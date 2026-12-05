import AxeBuilder from '@axe-core/playwright';
import type { Page, TestInfo } from '@playwright/test';
import type { Result } from 'axe-core';

/**
 * axe-core-Regelsätze für BITV 2.0 (verweist auf EN 301 549 / WCAG 2.1 AA) und WCAG 2.2 AA,
 * ergänzt um die Best Practices von axe.
 */
export const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa', 'EN-301-549', 'best-practice'];

export type Scheme = 'light' | 'dark';
export type Language = 'de' | 'en';

export interface Variant {
	language: Language;
	scheme: Scheme;
	/** Theme der Seite (gespeicherte Wahl des FinkProvider); ohne Angabe Fink. */
	theme?: string;
}

/** Setzt Sprache und Theme (über die gespeicherte Wahl) vor dem Laden der Seite. */
export async function prepare(page: Page, { language, theme = 'fink' }: Variant) {
	await page.addInitScript(
		([lng, th]) => {
			try {
				localStorage.setItem('fink-language', lng);
				localStorage.setItem('fink-theme', th);
			} catch {
				// ignorieren
			}
		},
		[language, theme] as const,
	);
}

/** Wartet, bis die Showcase gerendert ist und alle Web Components definiert und hydriert sind. */
export async function waitForApp(page: Page) {
	await page.waitForFunction(
		() => {
			if (document.querySelector('.boot')) return false;
			const root = document.getElementById('root');
			if (!root || !root.children.length) return false;
			const pending: Element[] = [];
			const walk = (scope: Document | ShadowRoot) => {
				scope.querySelectorAll('*').forEach((el) => {
					if (el.localName.includes('-') && !customElements.get(el.localName)) pending.push(el);
					if (el.shadowRoot) walk(el.shadowRoot);
				});
			};
			walk(document);
			return pending.length === 0;
		},
		undefined,
		{ timeout: 30_000 },
	);
	await page.evaluate(() => document.fonts.ready);
	// Auf die Stencil-Hydration warten: die Kolibri-Komponenten rendern asynchron NACH der
	// Registrierung — ohne diesen Wait läuft axe mitten im Rendern und meldet rotierende
	// Einzelfehler (fehlende H1, zugeklappte Code-Blöcke).
	await page.waitForFunction(
		() => {
			let pending = 0;
			const walk = (scope: Document | ShadowRoot) => {
				scope.querySelectorAll('*').forEach((el) => {
					if (el.localName.startsWith('fink-') && customElements.get(el.localName) && !el.classList.contains('hydrated')) pending += 1;
					if (el.shadowRoot) walk(el.shadowRoot);
				});
			};
			walk(document);
			return pending === 0;
		},
		undefined,
		{ timeout: 30_000 },
	);
	// Stencil rendert asynchron nach; zwei Frames plus kurze Ruhe für Watcher und Theme-Styles.
	await page.waitForTimeout(400);
}

export async function openRoute(page: Page, route: string, variant: Variant) {
	await prepare(page, variant);
	await page.goto(`/#${route}`);
	await waitForApp(page);
	await applyScheme(page, variant.scheme);
}

/** Schaltet das Farbschema um wie der SchemeToggle (color-scheme am Dokument). */
export async function applyScheme(page: Page, scheme: Scheme) {
	// Übergänge während des Wechsels aus (Dokument und alle Shadow Roots), sonst misst axe Zwischenfarben.
	await page.evaluate((s) => {
		const sheet = new CSSStyleSheet();
		sheet.replaceSync('*, *::before, *::after { transition: none !important; }');
		const roots: (Document | ShadowRoot)[] = [];
		const collect = (scope: Document | ShadowRoot) => {
			roots.push(scope);
			scope.querySelectorAll('*').forEach((el) => el.shadowRoot && collect(el.shadowRoot));
		};
		collect(document);
		roots.forEach((root) => (root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet]));
		document.documentElement.style.colorScheme = s;
		return new Promise<void>((resolve) =>
			requestAnimationFrame(() =>
				requestAnimationFrame(() => {
					roots.forEach((root) => (root.adoptedStyleSheets = root.adoptedStyleSheets.filter((x) => x !== sheet)));
					resolve();
				}),
			),
		);
	}, scheme);
}

export interface Finding {
	rule: string;
	impact?: string | null;
	help: string;
	helpUrl?: string;
	targets: string[];
	html: string[];
	summary?: string[];
}

const toFindings = (violations: Result[]): Finding[] =>
	violations.map((v) => ({
		rule: v.id,
		impact: v.impact,
		help: v.help,
		helpUrl: v.helpUrl,
		targets: v.nodes.map((n) => n.target.map((t) => (Array.isArray(t) ? t.join(' >>> ') : String(t))).join(' >>> ')),
		html: v.nodes.map((n) => n.html.slice(0, 300)),
		summary: v.nodes.map((n) => n.failureSummary ?? ''),
	}));

/** Führt axe-core mit den BITV/WCAG-Regeln auf der ganzen Seite (inklusive Shadow DOM) aus. */
export async function runAxe(page: Page, include?: string, { modal = false } = {}): Promise<Finding[]> {
	let builder = new AxeBuilder({ page }).withTags(AXE_TAGS);
	// Bei offenem modalem Overlay ist der Seiteninhalt inert; Seitenregeln gelten im geschlossenen Zustand (separat geprüft).
	if (modal) builder = builder.disableRules(['landmark-one-main', 'page-has-heading-one', 'region']);
	if (include) builder = builder.include(include);
	// Die Starter-Vorschauen sind eigene Dokumente mit eigenem <main>; sie prüft e2e/samples.spec.ts einzeln.
	builder = builder.exclude('.starter-frame');
	const results = await builder.analyze();
	return toFindings(results.violations);
}

/**
 * Wörter dürfen nicht per Auslassungszeichen gekürzt werden (text-overflow: ellipsis, line-clamp):
 * Abgeschnittene Inhalte sind für Screenreader-, Lupen- und Tastaturnutzende nicht sicher erreichbar
 * (WCAG 1.3.1, 1.4.4, 1.4.10, 1.4.12). Prüft alle sichtbaren Elemente inklusive Shadow DOM.
 */
export async function findTruncation(page: Page): Promise<Finding[]> {
	const hits = await page.evaluate(() => {
		const out: { target: string; html: string; reason: string }[] = [];
		const path = (el: Element): string => {
			const parts: string[] = [];
			let node: Element | null = el;
			while (node) {
				const id = node.id ? `#${node.id}` : '';
				const cls = typeof node.className === 'string' && node.className ? `.${node.className.trim().split(/\s+/).slice(0, 2).join('.')}` : '';
				parts.unshift(`${node.localName}${id}${cls}`);
				const parent: Node | null = node.parentNode;
				if (parent instanceof ShadowRoot) {
					parts.unshift('>>>');
					node = parent.host;
				} else node = node.parentElement;
				if (parts.length > 14) break;
			}
			return parts.join(' ').replace(/ >>> /g, ' >>> ');
		};
		const walk = (scope: Document | ShadowRoot) => {
			scope.querySelectorAll('*').forEach((el) => {
				const cs = getComputedStyle(el);
				const rect = el.getBoundingClientRect();
				const visible = cs.display !== 'none' && cs.visibility !== 'hidden' && (rect.width > 0 || rect.height > 0);
				if (visible) {
					const clamp = cs.getPropertyValue('-webkit-line-clamp');
					if (cs.textOverflow === 'ellipsis' && cs.overflowX !== 'visible' && el.textContent?.trim())
						out.push({ target: path(el), html: el.outerHTML.slice(0, 200), reason: 'text-overflow: ellipsis' });
					else if (clamp && clamp !== 'none' && el.textContent?.trim())
						out.push({ target: path(el), html: el.outerHTML.slice(0, 200), reason: `line-clamp: ${clamp}` });
				}
				if (el.shadowRoot) walk(el.shadowRoot);
			});
		};
		walk(document);
		// Auslassungszeichen in Texten und zugänglichen Namen (Codebeispiele ausgenommen).
		const ELLIPSIS = /…|\.\.\.(?!\w)/;
		const inCode = (node: Node) => {
			let n: Node | null = node;
			while (n) {
				if (n instanceof Element && (n.localName === 'pre' || n.localName === 'code' || n.localName === 'fink-code-block')) return true;
				n = n.parentNode instanceof ShadowRoot ? n.parentNode.host : n.parentNode;
			}
			return false;
		};
		const scanText = (scope: Document | ShadowRoot) => {
			const tw = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
			for (let n = tw.nextNode(); n; n = tw.nextNode()) {
				const text = n.textContent ?? '';
				const parent = n.parentElement;
				if (!parent || parent.localName === 'style' || parent.localName === 'script') continue;
				if (ELLIPSIS.test(text) && !inCode(n) && parent.getClientRects().length)
					out.push({ target: path(parent), html: text.trim().slice(0, 120), reason: 'Text mit Auslassungszeichen' });
			}
			scope.querySelectorAll('*').forEach((el) => {
				for (const attr of ['placeholder', 'aria-label', 'title', 'alt', 'aria-description']) {
					const value = el.getAttribute(attr);
					if (value && ELLIPSIS.test(value) && !inCode(el))
						out.push({ target: path(el), html: `${attr}="${value.slice(0, 120)}"`, reason: `${attr} mit Auslassungszeichen` });
				}
				if (el.shadowRoot) scanText(el.shadowRoot);
			});
		};
		scanText(document);
		return out;
	});
	if (!hits.length) return [];
	return [
		{
			rule: 'fink-no-ellipsis-truncation',
			impact: 'serious',
			help: 'Text darf nicht mit Auslassungszeichen gekürzt werden (text-overflow: ellipsis / line-clamp).',
			targets: hits.map((h) => `${h.target} [${h.reason}]`),
			html: hits.map((h) => h.html),
		},
	];
}

/**
 * DEBUG (Branch debug/reflow-320): misst den horizontalen Überlauf inklusive Shadow DOM und
 * html/body-Kennzahlen und meldet die Details immer, damit der CI-Lauf sie ausgeschrieben liefert.
 */
export async function findReflow(page: Page): Promise<Finding[]> {
	const hits = await page.evaluate(() => {
		const vw = document.documentElement.clientWidth;
		const lines = [
			`cw=${vw} docSW=${document.documentElement.scrollWidth} bodySW=${document.body.scrollWidth} bodyCW=${document.body.clientWidth} innerW=${window.innerWidth}`,
		];
		const out: string[] = [];
		const inScroller = (el: Element) => {
			let n: Element | null = el.parentElement;
			while (n && n !== document.body) {
				const ox = getComputedStyle(n).overflowX;
				if (ox === 'auto' || ox === 'scroll' || ox === 'hidden' || ox === 'clip') return true;
				n = n.parentElement;
			}
			return false;
		};
		const walk = (scope: Document | ShadowRoot, label: string) => {
			scope.querySelectorAll('*').forEach((el) => {
				const r = el.getBoundingClientRect();
				if (r.right > vw + 1 && !inScroller(el))
					out.push(
						`${label}${el.localName}${el.id ? '#' + el.id : ''} right=${Math.round(r.right)} w=${Math.round(r.width)} h=${Math.round(r.height)} «${(el.textContent ?? '').trim().slice(0, 60)}»`,
					);
				if (el.shadowRoot) walk(el.shadowRoot, `${label}${el.localName}>>>`);
			});
		};
		walk(document, '');
		// Randzone: NUR Elemente nahe/am rechten Rand mit margin-right != 0 oder right > Viewport.
		if (document.documentElement.scrollWidth > vw + 1) {
			const swNow = document.documentElement.scrollWidth;
			const near: string[] = [];
			const walkNear = (scope: Document | ShadowRoot, label: string) => {
				scope.querySelectorAll('*').forEach((el) => {
					const r = el.getBoundingClientRect();
					if (r.right >= vw - 32 && r.right <= vw + 200) {
						const cs = getComputedStyle(el);
						if (cs.marginRight !== '0px' || r.right > vw + 1)
							near.push(
								`${label}${el.localName}${el.id ? '#' + el.id : ''} right=${Math.round(r.right)} w=${Math.round(r.width)} mr=${cs.marginRight} ml=${cs.marginLeft} display=${cs.display} pos=${cs.position} «${(el.textContent ?? '').trim().slice(0, 40)}»`,
							);
					}
					if (el.shadowRoot) walkNear(el.shadowRoot, `${label}${el.localName}>>>`);
				});
			};
			walkNear(document, '');
			// Differential: scrollWidth mit überall margin-right:0 (Dokument + Shadow Roots).
			const killedM: HTMLStyleElement[] = [];
			const style = document.createElement('style');
			style.textContent = '* { margin-right: 0 !important; }';
			document.head.append(style);
			killedM.push(style);
			const killShadowMargins = (scope: Document | ShadowRoot) => {
				scope.querySelectorAll('*').forEach((el) => {
					if (el.shadowRoot) {
						const s = document.createElement('style');
						s.textContent = '* { margin-right: 0 !important; }';
						el.shadowRoot.append(s);
						killedM.push(s);
						killShadowMargins(el.shadowRoot);
					}
				});
			};
			killShadowMargins(document);
			const swOhneMargins = document.documentElement.scrollWidth;
			for (const s of killedM) s.remove();
			out.unshift(`--- Randzone (mr!=0 | right>vw): ${near.length} ---`, ...near.slice(0, 60), `marginDiff: swMit=${swNow} swOhneMargins=${swOhneMargins}`);
		}
		// Layout-Bisect: Blende Kinder schrittweise aus und finde das minimale Element, das die 336 px verursacht.
		const bisect: string[] = [];
		if (document.documentElement.scrollWidth > vw + 1) {
			const overflowed = () => document.documentElement.scrollWidth > vw + 1;
			const hidden: { el: Element; display: string }[] = [];
			const hide = (el: Element) => {
				hidden.push({ el, display: (el as HTMLElement).style.display });
				(el as HTMLElement).style.display = 'none';
			};
			const restore = () => {
				for (const h of hidden) (h.el as HTMLElement).style.display = h.display;
				hidden.length = 0;
			};
			const all = (scope: ParentNode | HTMLSlotElement): Element[] =>
				scope instanceof HTMLSlotElement ? scope.assignedElements() : [...scope.children];
			// Sequentielle Eliminierung: Kinder bleiben hidden, bis einer den Überlauf alleine wegnimmt.
			let scope: ParentNode | HTMLSlotElement = document;
			let path = 'body';
			for (let depth = 0; depth < 25; depth += 1) {
				const kids = all(scope);
				const bad: string[] = [];
				let deeper: Element | undefined;
				for (const kid of kids) {
					if (kid.localName === 'style' || kid.localName === 'script') continue;
					hide(kid);
					if (!overflowed()) {
						// Ohne dieses Kind ist der Überlauf weg: Täter gefunden. Es bleibt SICHTBAR (Wiederherstellung),
						// seine unschuldigen Geschwister bleiben ausgeblendet, damit der Überlauf auf der Folgeebene messbar bleibt.
						restore();
						bad.push(`${(kid as HTMLElement).tagName.toLowerCase()}${kid.id ? '#' + kid.id : ''}.${typeof kid.className === 'string' ? kid.className.split(' ')[0] : ''}`);
						deeper = kid;
						for (const other of kids) {
							if (other !== kid && other.localName !== 'style' && other.localName !== 'script') hide(other);
						}
						break;
					}
				}
				if (!deeper) {
					bisect.push(`${path}: kein einzelnes Kind trägt den Überlauf (alle hidden, sw=${document.documentElement.scrollWidth}) — Ursache ist der Knoten selbst`);
					break;
				}
				bisect.push(`${path} → ${bad.join(', ')} (sw=${document.documentElement.scrollWidth})`);
				path += ' > ' + `${(deeper as HTMLElement).tagName.toLowerCase()}${deeper.id ? '#' + deeper.id : ''}`;
				const sr = (deeper as HTMLElement).shadowRoot;
				if (sr) {
					scope = sr;
					path += '>>>';
				} else if (deeper instanceof HTMLSlotElement || deeper.children.length) {
					scope = deeper;
				} else {
					bisect.push(`ENDBLATT: ${path} outerHTML=${(deeper as HTMLElement).outerHTML.slice(0, 300)}`);
					break;
				}
				if (!all(scope).length) {
					bisect.push(`ENDBLATT leer: ${path} outerHTML=${(deeper as HTMLElement).outerHTML.slice(0, 300)}`);
					break;
				}
			}
		}
		// Pseudo-Elemente: absolut positionierte ::before/::after mit negativem right oder links über dem Rand.
		const pseudo: string[] = [];
		const walkPseudo = (scope: Document | ShadowRoot, label: string) => {
			scope.querySelectorAll('*').forEach((el) => {
				for (const kind of ['::before', '::after'] as const) {
					const cs = getComputedStyle(el, kind);
					const content = cs.content;
					if (!content || content === 'none' || content === 'normal') continue;
					const pos = cs.position;
					const right = cs.right;
					const width = cs.width;
					if (pos === 'absolute' && (right.startsWith('-') || right === '0px' || width === '0px'))
						pseudo.push(`${label}${el.localName}${el.id ? '#' + el.id : ''}${kind} pos=${pos} right=${right} w=${width} ff=${cs.fontFamily.slice(0, 30)}`);
				}
				if (el.shadowRoot) walkPseudo(el.shadowRoot, `${label}${el.localName}>>>`);
			});
		};
		walkPseudo(document, '');
		// Differential: scrollWidth einmal normal, einmal mit content:none auf allen Pseudos (Dokument + Shadow Roots).
		const before = document.documentElement.scrollWidth;
		const killed: HTMLStyleElement[] = [];
		const kill = document.createElement('style');
		kill.textContent = '*::before, *::after { content: none !important; }';
		document.head.append(kill);
		killed.push(kill);
		const killShadows = (scope: Document | ShadowRoot) => {
			scope.querySelectorAll('*').forEach((el) => {
				if (el.shadowRoot) {
					const s = document.createElement('style');
					s.textContent = '*::before, *::after { content: none !important; }';
					el.shadowRoot.append(s);
					killed.push(s);
					killShadows(el.shadowRoot);
				}
			});
		};
		killShadows(document);
		const after = document.documentElement.scrollWidth;
		for (const s of killed) s.remove();
		return [
			...lines,
			`pseudoDiff: swVorher=${before} swOhnePseudos=${after}`,
			...bisect.slice(0, 40),
			...out.slice(0, 120),
			...pseudo.slice(0, 40),
		];
	});
	if (!hits.length) return [];
	return [
		{
			rule: 'fink-reflow-debug',
			impact: 'minor',
			help: 'Debug-Scan: horizontale Überläufer inklusive Shadow DOM.',
			targets: hits,
			html: [],
		},
	];
}

/**
 * WCAG 2.4.11 Fokus nicht verdeckt (Minimum): Jedes per Tab erreichbare Element wird fokussiert (der Browser
 * scrollt es dabei in den sichtbaren Bereich); gemeldet wird, wenn es danach vollständig von anderen Inhalten
 * (z. B. angehefteter Kopfzeile, Cookie-Banner) überdeckt ist.
 */
export async function findObscuredFocus(page: Page): Promise<Finding[]> {
	const hits = await page.evaluate(() => {
		const out: string[] = [];
		const tabbables: HTMLElement[] = [];
		// inert wirkt im Flat Tree, also auch über Slots und Shadow-Grenzen hinweg.
		const isInert = (el: Element) => {
			for (let n: Node | null = el; n;) {
				if (n instanceof Element && n.hasAttribute('inert')) return true;
				n = (n instanceof Element && n.assignedSlot) || (n instanceof ShadowRoot ? n.host : n.parentNode);
			}
			return false;
		};
		const walk = (scope: Document | ShadowRoot) => {
			scope.querySelectorAll<HTMLElement>('*').forEach((el) => {
				if (el.shadowRoot) walk(el.shadowRoot);
				if (el.tabIndex < 0 || (el as HTMLButtonElement).disabled || el.localName.includes('-')) return;
				const cs = getComputedStyle(el);
				if (cs.visibility === 'hidden' || !el.getClientRects().length || isInert(el)) return;
				tabbables.push(el);
			});
		};
		walk(document);
		const deepHit = (x: number, y: number) => {
			let hit: Element | null = document.elementFromPoint(x, y);
			while (hit?.shadowRoot) {
				const inner = hit.shadowRoot.elementFromPoint(x, y);
				if (!inner || inner === hit) break;
				hit = inner;
			}
			return hit;
		};
		const composedContains = (outer: Element, inner: Element | null) => {
			for (let n: Node | null = inner; n; n = n instanceof ShadowRoot ? n.host : n.parentNode) if (n === outer) return true;
			return false;
		};
		const describe = (el: Element) =>
			`${el.localName}${el.id ? '#' + el.id : ''}${el.getAttribute('aria-label') ? `[aria-label="${el.getAttribute('aria-label')}"]` : ''} „${(el.textContent ?? '').trim().slice(0, 40)}“`;
		// Visuell versteckte Eingaben (z. B. Checkbox mit eigener Darstellung): Bezug ist der sichtbare Container.
		const visualOf = (el: Element): Element => {
			let n: Element | null = el;
			while (n) {
				const cs = getComputedStyle(n);
				const r = n.getBoundingClientRect();
				const hidden = r.width <= 2 || r.height <= 2 || cs.opacity === '0' || (cs.clipPath !== 'none' && cs.clipPath !== '') || cs.clip.startsWith('rect');
				if (!hidden) return n;
				const parent: Node | null = n.parentNode;
				n = parent instanceof ShadowRoot ? parent.host : (parent as Element | null);
			}
			return el;
		};
		for (const focusable of tabbables) {
			focusable.focus({ preventScroll: false });
			const el = visualOf(focusable);
			const r = el.getBoundingClientRect();
			if (r.width < 1 || r.height < 1) continue;
			const vw = document.documentElement.clientWidth;
			const vh = window.innerHeight;
			const points = [
				[r.left + r.width / 2, r.top + r.height / 2],
				[r.left + 2, r.top + 2],
				[r.right - 2, r.top + 2],
				[r.left + 2, r.bottom - 2],
				[r.right - 2, r.bottom - 2],
			].filter(([x, y]) => x >= 0 && y >= 0 && x < vw && y < vh);
			if (!points.length) continue; // außerhalb des Viewports, z. B. in eigenen Scrollbereichen
			const visible = points.some(([x, y]) => {
				const hit = deepHit(x, y);
				return hit === el || composedContains(el, hit) || (hit !== null && composedContains(hit, el));
			});
			if (!visible) {
				const cover = deepHit(points[0][0], points[0][1]);
				out.push(`${describe(el)} verdeckt von ${cover ? describe(cover) : '?'}`);
			}
		}
		(document.activeElement as HTMLElement | null)?.blur();
		window.scrollTo(0, 0);
		return out;
	});
	if (!hits.length) return [];
	return [
		{
			rule: 'fink-focus-not-obscured',
			impact: 'serious',
			help: 'Fokussierte Elemente dürfen nicht vollständig verdeckt sein (WCAG 2.4.11).',
			targets: hits,
			html: [],
		},
	];
}

/** Rohe KoliBri-Übersetzungsschlüssel („kol-close“) als sichtbarer Text oder zugänglicher Name. */
export async function findRawTranslationKeys(page: Page): Promise<Finding[]> {
	const hits = await page.evaluate(() => {
		const KEY = /^kol-[a-z]+(-[a-z]+)+$/;
		// Tag-Namen (z. B. „fink-input-text“ in einer Tabelle) sind Inhalt, keine Übersetzungsschlüssel.
		const isKey = (value: string) => KEY.test(value) && !customElements.get(value);
		const out: string[] = [];
		// Nur Texte, die KoliBri selbst rendert (Shadow DOM der fink-*-Komponenten); Tag-Namen in der Doku sind gewollt.
		const walk = (scope: Document | ShadowRoot, inKolibri: boolean) => {
			scope.querySelectorAll('*').forEach((el) => {
				if (el.shadowRoot) walk(el.shadowRoot, el.localName.startsWith('fink-'));
				if (!inKolibri) return;
				for (const attr of ['aria-label', 'title', 'placeholder', 'alt', 'aria-description']) {
					const v = el.getAttribute(attr);
					if (v && isKey(v.trim())) out.push(`${el.localName}[${attr}="${v}"]`);
				}
				for (const node of el.childNodes)
					if (node.nodeType === Node.TEXT_NODE && isKey((node.textContent ?? '').trim())) out.push(`${el.localName}: ${node.textContent?.trim()}`);
			});
		};
		walk(document, false);
		return out;
	});
	if (!hits.length) return [];
	return [
		{
			rule: 'fink-raw-translation-key',
			impact: 'serious',
			help: 'Texte und zugängliche Namen dürfen keine unübersetzten Schlüssel sein (WCAG 2.4.6, 4.1.2).',
			targets: hits,
			html: [],
		},
	];
}

/**
 * WCAG 1.4.12 Textabstand / BITV 9.1.4.12: Zeilenhöhe 1,5, Absatzabstand 2em, Zeichenabstand 0,12em und
 * Wortabstand 0,16em dürfen keinen Inhalt abschneiden. Setzt die Werte im Dokument und in allen Shadow Roots und
 * meldet Elemente mit eigenem Text, die danach in einem nicht scrollbaren Bereich überlaufen.
 */
export async function findTextSpacingClipping(page: Page): Promise<Finding[]> {
	await page.evaluate(() => {
		const css = `*, *::before, *::after { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-block-end: 2em !important; }`;
		const sheet = new CSSStyleSheet();
		sheet.replaceSync(css);
		const apply = (scope: Document | ShadowRoot) => {
			scope.adoptedStyleSheets = [...scope.adoptedStyleSheets, sheet];
			scope.querySelectorAll('*').forEach((el) => el.shadowRoot && apply(el.shadowRoot));
		};
		apply(document);
	});
	await page.waitForTimeout(300);
	const hits = await page.evaluate(() => {
		const out: string[] = [];
		const ownText = (el: Element) => [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && (n.textContent ?? '').trim().length > 0);
		const walk = (scope: Document | ShadowRoot) => {
			scope.querySelectorAll('*').forEach((el) => {
				if (el.shadowRoot) walk(el.shadowRoot);
				if (!(el instanceof HTMLElement) || !ownText(el) || ['input', 'textarea', 'select', 'option', 'script', 'style', 'pre', 'code'].includes(el.localName))
					return;
				const cs = getComputedStyle(el);
				if (cs.display === 'none' || cs.visibility === 'hidden' || !el.getClientRects().length) return;
				const clipsX = cs.overflowX === 'hidden' || cs.overflowX === 'clip';
				const clipsY = cs.overflowY === 'hidden' || cs.overflowY === 'clip';
				// Visuell versteckte Texte (sr-only) sind gewollt abgeschnitten.
				if (el.clientWidth <= 1 || el.clientHeight <= 1 || cs.clip.startsWith('rect') || (cs.clipPath !== 'none' && cs.clipPath !== '')) return;
				const overX = clipsX && el.scrollWidth > el.clientWidth + 2;
				const overY = clipsY && el.scrollHeight > el.clientHeight + 2;
				if (overX || overY)
					out.push(
						`${el.localName}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''} „${(el.textContent ?? '').trim().slice(0, 50)}“ (${overX ? `Breite ${el.scrollWidth}>${el.clientWidth}` : ''}${overY ? ` Höhe ${el.scrollHeight}>${el.clientHeight}` : ''})`,
					);
			});
		};
		walk(document);
		return out;
	});
	if (!hits.length) return [];
	return [
		{
			rule: 'fink-text-spacing',
			impact: 'serious',
			help: 'Mit erhöhten Textabständen darf kein Inhalt abgeschnitten werden (WCAG 1.4.12).',
			targets: hits,
			html: [],
		},
	];
}

/** Alle Fink-Zusatzprüfungen zu axe-core. */
export async function runFinkChecks(page: Page, { reflow = false, focus = true } = {}): Promise<Finding[]> {
	const findings = [...(await findTruncation(page)), ...(await findRawTranslationKeys(page))];
	if (reflow) findings.push(...(await findReflow(page)));
	if (focus) findings.push(...(await findObscuredFocus(page)));
	return findings;
}

export function formatFindings(findings: Finding[]): string {
	return findings
		.map(
			(f) =>
				`• [${f.impact ?? '-'}] ${f.rule}: ${f.help}\n${f.targets.map((t, i) => `    - ${t}${f.summary?.[i] ? `\n      ${f.summary[i].replace(/\n/g, '\n      ')}` : ''}`).join('\n')}`,
		)
		.join('\n');
}

export async function attach(testInfo: TestInfo, findings: Finding[]) {
	if (!findings.length) return;
	const body = JSON.stringify(findings, null, 2);
	await testInfo.attach('a11y-findings.json', { body, contentType: 'application/json' });
	// Optional alle Funde gesammelt ablegen, z. B. für eine Auswertung über alle Routen.
	const dir = process.env.A11Y_REPORT_DIR;
	if (dir) {
		const { mkdirSync, writeFileSync } = await import('node:fs');
		mkdirSync(dir, { recursive: true });
		const name = `${testInfo.project.name}${testInfo.title.replace(/^a11y /, '_').replace(/[^\w-]+/g, '_')}.json`;
		writeFileSync(`${dir}/${name}`, JSON.stringify({ project: testInfo.project.name, title: testInfo.title, findings }, null, 2));
	}
}

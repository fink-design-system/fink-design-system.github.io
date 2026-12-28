import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Locator, type Page } from '@playwright/test';

/**
 * Helfer der Stichprobe: dieselben Prüfungen für alle Varianten. Gefunden wird über Rollen und zugängliche
 * Namen; nur wo eine Bibliothek ihre Struktur nicht ändern lässt, wird sie hier benannt.
 */

export const VARIANTEN = [
	{ id: 'fink', name: 'Fink' },
	{ id: 'react-aria', name: 'React Aria' },
	{ id: 'lion', name: 'Lion' },
	{ id: 'ark', name: 'Ark UI' },
	{ id: 'base-ui', name: 'Base UI' },
] as const;

/** Die Varianten einer Komponente, je mit der Adresse ihrer Seite. */
export function fuer(komponente: string) {
	return VARIANTEN.map((v) => ({ ...v, url: `/stichprobe/${komponente}-${v.id}.html` }));
}

export type AusnahmeGrund = 'baustein-fehlt' | 'pruefstand-grenze' | 'abweichung';

/**
 * Ausnahme einer Variante mit Grund. Der Grund steht im Bericht und entscheidet, wie die Prüfung zählt:
 * - baustein-fehlt: Die Bibliothek hat keinen Baustein dafür; die Prüfung läuft nicht.
 * - pruefstand-grenze: Der Prüfstand kann es in dieser Variante nicht messen; die Prüfung läuft nicht.
 * - abweichung: Der Nachbau erfüllt die Vorgabe nicht. Die Prüfung läuft und muss scheitern; sie zählt als
 *   nicht erfüllt. Kann der Nachbau es doch, meldet Playwright einen unerwarteten Erfolg — so bleibt keine
 *   überholte Ausnahme stehen.
 */
export function ausnahme(bedingung: boolean, grund: AusnahmeGrund, text: string) {
	if (grund === 'abweichung') test.fail(bedingung, `[${grund}] ${text}`);
	else test.fixme(bedingung, `[${grund}] ${text}`);
}

/** Englische Bedienwörter, die in keiner Variante auftauchen dürfen. */
const ENGLISH =
	/\b(Remove|Browse|Select|Choose|files?|No files?|Upload|selected|Clear|Drop (?:files|here)|Previous|Next|Month|Year|Today|Sort|ascending|descending|Ascending|Descending|Open|Close|Dismiss|Tab|Panel|required|Required|Error|Invalid|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/;

/** Zugänglicher Name des tief fokussierten Elements (auch durch Shadow DOM), „body“ ohne Fokus im Dokument. */
export function tiefFokus(page: Page): Promise<string> {
	return page.evaluate(() => {
		let el = document.activeElement as (HTMLElement & { shadowRoot?: ShadowRoot; activeElement?: Element | null }) | null;
		while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement as HTMLElement;
		if (!el || el === document.body) return 'body';
		return (el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 60);
	});
}

/** Alle protokollierten Ereignisse der Seite (siehe src/stichprobe/ereignis.ts). */
export function ereignisse(page: Page): Promise<{ name: string; detail: unknown }[]> {
	return page.evaluate(() => (window as unknown as { __ereignisse: { name: string; detail: unknown }[] }).__ereignisse ?? []);
}

/** Lädt eine Seite und wartet, bis das benannte Element da ist. */
export async function oeffnen(page: Page, url: string, element?: Locator) {
	await page.goto(url);
	if (element) await element.first().waitFor();
	await page.waitForTimeout(400);
}

/** Konsolenfehler ab jetzt sammeln; vor dem Laden aufrufen. */
export function sammleFehler(page: Page): string[] {
	const fehler: string[] = [];
	// Mit Adresse: „Failed to load resource" nennt sonst nicht, welche Datei fehlt.
	// Die Anfrage des Browsers nach /favicon.ico ist kein Fehler der Seite; sie scheitert am Prüfstand, je nach Zeitpunkt.
	page.on('console', (message) => {
		if (message.type() !== 'error' || message.location().url.endsWith('/favicon.ico')) return;
		fehler.push(message.location().url ? `${message.text()} (${message.location().url})` : message.text());
	});
	page.on('pageerror', (error) => fehler.push(error.message));
	return fehler;
}

const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'EN-301-549', 'best-practice'];

/**
 * Keine axe-Funde im aktuellen Zustand (WCAG 2.2 AA, EN 301 549, best-practice). Regeln, die axe nicht
 * abschließend beurteilen kann, sind kein Fund, werden aber als Hinweis an die Prüfung gehängt.
 */
export async function axeSauber(page: Page, zustand: string, ohne: string[] = []) {
	// Eingeschwungenen Zustand prüfen: CSS-Übergänge nach einem Klick (bis 0,5 s) abwarten, für alle Basen gleich.
	await page.waitForTimeout(600);
	const result = await new AxeBuilder({ page }).withTags(AXE_TAGS).disableRules(ohne).analyze();
	expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`), `axe-Funde im Zustand „${zustand}“`).toEqual([]);
	if (result.incomplete.length > 0) {
		test.info().annotations.push({ type: 'hinweis', description: `axe nicht abschließend beurteilt („${zustand}“): ${result.incomplete.map((r) => r.id).join(', ')}` });
	}
}

/** Alle sichtbaren und hilfsmittelrelevanten Texte im Hauptbereich sind deutsch. */
export async function texteDeutsch(page: Page) {
	const text = await page.locator('main').evaluate((main) => {
		const parts: string[] = [];
		const walk = (node: Node) => {
			if (node instanceof Element && node.id === 'event-log') return;
			if (node.nodeType === Node.TEXT_NODE) parts.push(node.textContent ?? '');
			if (node instanceof Element) {
				if (node.shadowRoot) node.shadowRoot.childNodes.forEach(walk);
				for (const attr of ['aria-label', 'title', 'placeholder']) {
					const value = node.getAttribute(attr);
					if (value) parts.push(value);
				}
			}
			node.childNodes.forEach(walk);
		};
		walk(main);
		return parts.join(' ').replace(/\s+/g, ' ');
	});
	expect(text, 'Englische Texte gefunden').not.toMatch(ENGLISH);
}

/** Bei 320 Pixeln Breite scrollt die Seite nicht seitlich (WCAG 1.4.10 Reflow). */
export async function keinSeitlichesScrollen(page: Page) {
	await page.setViewportSize({ width: 320, height: 800 });
	await page.waitForTimeout(300);
	expect(await page.evaluate(() => document.documentElement.scrollWidth), 'Seitenbreite bei 320 Pixeln').toBeLessThanOrEqual(320);
}

export function keineKonsolenfehler(fehler: string[]) {
	expect(fehler).toEqual([]);
}

/** Kennzeichen des tief fokussierten Elements, „body“ ohne Fokus im Dokument. */
function fokusKennzeichen(page: Page): Promise<string> {
	return page.evaluate(() => {
		let el = document.activeElement as (HTMLElement & { shadowRoot?: ShadowRoot; activeElement?: Element | null }) | null;
		while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement as HTMLElement;
		if (!el || el === document.body) return 'body';
		const zähler = window as unknown as { __fokusZaehler?: number };
		zähler.__fokusZaehler = (zähler.__fokusZaehler ?? 0) + 1;
		return ((el as HTMLElement & { __fokusKennzeichen?: string }).__fokusKennzeichen ??= `element-${zähler.__fokusZaehler}`);
	});
}

/**
 * Wartet, bis der Fokus ruht: zwei Prüfungen hintereinander zeigen dasselbe Element. Die Fokusfallen der
 * Bibliotheken führen den Fokus in mehreren asynchronen Schritten (über unsichtbare Wächter-Elemente).
 */
export async function ruhigerFokus(page: Page) {
	let vorher = await fokusKennzeichen(page);
	for (let i = 0; i < 25; i++) {
		await page.waitForTimeout(40);
		const jetzt = await fokusKennzeichen(page);
		if (jetzt === vorher) return;
		vorher = jetzt;
	}
}

/** Ist das Element (oder etwas in ihm) fokussiert? */
function istFokussiert(locator: Locator) {
	return locator.evaluate((el) => el.matches(':focus') || el.matches(':focus-within')).catch(() => false);
}

/**
 * Screenshot, der zwei Aufnahmen hintereinander gleich ist. Der Browser zeichnet einen Fokuswechsel nicht
 * sofort: ein zu früh aufgenommenes Bild zeigt noch den vorigen Zustand.
 */
async function stabilesBild(page: Page, clip: { x: number; y: number; width: number; height: number }) {
	let bild: Buffer | null = null;
	for (let i = 0; i < 20; i++) {
		const naechstes: Buffer = await page.screenshot({ clip, animations: 'disabled' });
		if (bild?.equals(naechstes)) return bild;
		bild = naechstes;
		await page.waitForTimeout(50);
	}
	return bild!;
}

/**
 * Fokus ist im Hochkontrastmodus sichtbar: der Screenshotausschnitt ändert sich, wenn das Element fokussiert
 * wird. Das belegt Anwesenheit einer Fokusanzeige, nicht ihren Kontrast (1.4.11).
 *
 * Der blinkende Textcursor täuscht sonst eine Fokusanzeige vor — bei Eingabefeldern bestand die Prüfung so
 * auch ohne jeden Ring. caret-color wirkt im Hochkontrastmodus nicht, deshalb sind Eingabefelder während der
 * Prüfung schreibgeschützt. Bei offenen modalen Dialogen ist `anker` auf false zu setzen, denn der Hintergrund
 * ist nicht klickbar.
 */
export async function fokusSichtbar(page: Page, ziele: [string, Locator][], { anker = true }: { anker?: boolean } = {}) {
	await page.emulateMedia({ forcedColors: 'active' });
	const pruefungen: Record<string, boolean> = {};
	for (const [name, locator] of ziele) {
		await locator.evaluate((el) => {
			const felder = [el, ...((el as HTMLElement).shadowRoot?.querySelectorAll('input, textarea') ?? [])];
			for (const feld of felder) {
				if (feld instanceof HTMLInputElement || feld instanceof HTMLTextAreaElement) feld.readOnly = true;
			}
		});
		const box = (await locator.boundingBox())!;
		// Mit Rand, damit auch Anzeigen mit Abstand zum Element (outline-offset) im Ausschnitt liegen.
		const clip = { x: Math.max(0, box.x - 16), y: Math.max(0, box.y - 16), width: box.width + 32, height: box.height + 32 };
		if (anker) await page.locator('h1').click();
		// Ein Ziel, das schon fokussiert ist (etwa der erste Knopf im frisch geöffneten Dialog), hat keinen
		// „vorher"-Zustand: erst wegtabben.
		else if (await istFokussiert(locator)) await page.keyboard.press('Tab');
		await ruhigerFokus(page);
		const vorher = await stabilesBild(page, clip);
		// Fokus per Tastatur aufbauen, denn :focus-visible zeigt den Ring nur dann zuverlässig. Erreicht die
		// Tab-Kette das Ziel nicht (etwa eine Kopfzelle, die React Aria außerhalb der Kette hält), wird es
		// programmatisch fokussiert.
		let fokussiert = false;
		for (let i = 0; i < 30 && !fokussiert; i++) {
			await page.keyboard.press('Tab');
			await ruhigerFokus(page);
			fokussiert = await istFokussiert(locator);
		}
		if (!fokussiert) await locator.focus();
		const nachher = await stabilesBild(page, clip);
		pruefungen[name] = !vorher.equals(nachher);
	}
	expect(pruefungen, `Fokus sichtbar (${await tiefFokus(page)})`).toEqual(Object.fromEntries(ziele.map(([name]) => [name, true])));
	await page.emulateMedia({ forcedColors: 'none' });
}

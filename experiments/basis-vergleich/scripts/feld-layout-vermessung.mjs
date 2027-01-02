/**
 * Form-Field-Layout-Vermessung (Phase 2, Schritt 4): Die Layout-Differenz (95 → ~122 ms gemischt)
 * stammt laut Bundle-Zählung nicht aus mehr JS-forced-reflow (layout-lesende APIs ~identisch).
 * Das Skript vermisst das gerenderte DOM der gemischt-Block-Typen je Slot: Knotenzahl, Schachtel-
 * tiefe über nested Shadow Roots, Element-Typen und die berechneten layout-relevanten Eigenschaften
 * der ersten Struktur-Elemente. Slots: 4.5 und rc2. Schreibt results/feld-layout-vermessung.json.
 * Ausführen: `node scripts/feld-layout-vermessung.mjs` (TYPEN=kol-input-text,... übersteuerbar).
 * Nicht parallel zu anderen Messungen laufen lassen (Mac, eigener Preview).
 */
import { startPreview, bereit } from './server.mjs';
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';

const SLOTS = [
	{ id: '4.5', dist: 'dist-einzeln/kolibri-perf-4.5', port: 4481 },
	{ id: 'rc2', dist: 'dist-einzeln/kolibri-perf-5.1-rc2', port: 4482 },
];
const N = 3;
const TYPEN = (process.env.TYPEN ?? 'kol-input-text,kol-heading,kol-progress,kol-quote,kol-button,kol-badge').split(',');
const ATTRS = {
	'kol-quote': { _quote: 'Ein Messzitat für die Vermessung.' },
};
const DEFAULT_ATTRS = { _label: 'Messfeld' };

const LAYOUT_PROPS = ['display', 'gridTemplateColumns', 'flexDirection', 'position', 'contain', 'contentVisibility', 'padding', 'gap'];

const servers = SLOTS.map((s) => startPreview(s.port, s.dist));
await bereit(SLOTS.map((s) => s.port));
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const raw = {};
try {
	for (const s of SLOTS) {
		const page = await browser.newPage();
		await page.goto(`http://localhost:${s.port}/kolibri-perf.html`, { waitUntil: 'networkidle' });
		await page.evaluate(() => window.kolibriReady);
		const messung = await page.evaluate(
			({ n, props, types }) => {
				const stage = document.getElementById('stage');
				const hosts = [];
				for (const typ of types) {
					const label = typ === 'kol-quote' ? null : 'Messfeld';
					const el = document.createElement(customElements.get(typ.replace(/^kol-/, 'fink-')) ? typ.replace(/^kol-/, 'fink-') : typ);
					if (label) el.setAttribute('_label', label);
					if (typ === 'kol-quote') el.setAttribute('_quote', 'Ein Messzitat für die Vermessung.');
					if (typ === 'kol-input-text') el.setAttribute('_hint', 'Hinweis');
					stage.appendChild(el);
					hosts.push({ el, typ });
				}
				return new Promise((done) => {
					const check = () => (hosts.every((h) => h.el.classList.contains('hydrated')) ? done() : requestAnimationFrame(check));
					check();
				}).then(() => {
					const felder = hosts.map(({ el: host, typ }) => {
						const root = host.shadowRoot;
						const alle = [];
						const sammle = (r, d) => {
							if (!(r instanceof ShadowRoot)) return;
							for (const child of r.querySelectorAll('*')) {
								alle.push({ el: child, d });
								if (child.shadowRoot) sammle(child.shadowRoot, d + 1);
							}
						};
						sammle(root, 0);
						const tiefe = alle.length ? Math.max(...alle.map((e) => e.d)) : 0;
						const ebenen = alle.slice(0, 8).map(({ el, d }) => {
							const cs = getComputedStyle(el);
							return { tag: el.tagName.toLowerCase(), ebene: d, ...Object.fromEntries(props.map((p) => [p, cs[p]])) };
						});
						const input = root instanceof ShadowRoot ? root.querySelector('input') : null;
						const inputRect = input ? input.getBoundingClientRect().toJSON() : null;
						return {
							typ,
							knoten: alle.length,
							tiefe,
							elementTypen: alle.reduce((acc, e) => ((acc[e.el.tagName.toLowerCase()] = (acc[e.el.tagName.toLowerCase()] ?? 0) + 1), acc), {}),
							ebenen,
							inputRect,
						};
					});
					stage.innerHTML = '';
					return felder;
				});
			},
			{ n: N, props: LAYOUT_PROPS, types: TYPEN },
		);
		raw[s.id] = messung;
		const jeTyp = {};
		for (const f of messung) (jeTyp[f.typ] ??= []).push(f);
		for (const [typ, fs] of Object.entries(jeTyp)) console.log(s.id, typ, 'Knoten:', fs.map((f) => f.knoten).join(','), 'Tiefe:', fs.map((f) => f.tiefe).join(','));
		await page.close();
	}
} finally {
	await browser.close();
	servers.forEach((sv) => sv.kill());
}
writeFileSync('results/feld-layout-vermessung.json', JSON.stringify({ stand: new Date().toISOString(), typen: TYPEN, raw }, null, '\t') + '\n');
console.log('Ergebnis in results/feld-layout-vermessung.json');

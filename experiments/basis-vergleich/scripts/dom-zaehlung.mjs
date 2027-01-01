/**
 * Knotenzählung (Kreuzverhör-Nachmessung vom 01.01.2027): Wie viel DOM bauen die Versionen?
 * Entkräftet die „mehr DOM"-Lesart des CPU-Profils — siehe KOLIBRI-OPTIMIERUNG.md, Korrekturen.
 * Zählt je Slot und Szenario Light-DOM-Knoten, Shadow-DOM-Knoten, deren Attribute und Roots nach
 * der Hydration; Zählung, kein Timing — keine Warmup-Phasen nötig. Slots über Kommandozeile:
 * `node scripts/dom-zaehlung.mjs 4.5-profile rc2-profile` (Default wie im Nachmessungs-Lauf).
 * Nicht parallel zu anderen Messungen laufen lassen. PW_CHROMIUM für einen System-Browser.
 */
import { startPreview, bereit } from './server.mjs';
import { chromium } from '@playwright/test';

const SLOTS = (process.argv.slice(2).length ? process.argv.slice(2) : ['4.5-profile', 'rc2-profile']).map((id, i) => ({
	id,
	dist: `dist-einzeln/kolibri-perf-${id}`,
	port: 4361 + i,
}));
const SCENARIOS = {
	ohne: [['kol-heading', ['_label','_level']], ['kol-progress', ['_label','_value','_max']], ['kol-quote', ['_label','_quote','_href']]],
	input: [['kol-input-text', ['_label']]],
};

const servers = SLOTS.map((s) => startPreview(s.port, s.dist));
await bereit(SLOTS.map((s) => s.port));
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
try {
	for (const [sid, types] of Object.entries(SCENARIOS)) {
		const perType = sid === 'ohne' ? 150 : 150;
		for (const s of SLOTS) {
			const page = await browser.newPage();
			await page.goto('http://localhost:' + s.port + '/kolibri-perf.html', { waitUntil: 'networkidle' });
			await page.evaluate(() => window.kolibriReady);
			const z = await page.evaluate(({ types, perType }) => {
				const stage = document.getElementById('stage');
				const frag = document.createDocumentFragment();
				const els = [];
				for (const [tag, attrs] of types) {
					for (let i = 0; i < perType; i++) {
						const el = document.createElement(customElements.get('fink-button') ? tag.replace(/^kol-/, 'fink-') : tag);
						for (const a of attrs) el.setAttribute(a, 'x');
						frag.appendChild(el); els.push(el);
					}
				}
				stage.appendChild(frag);
				const fink = customElements.get('fink-button');
				return new Promise((done) => {
					const check = () => (els.every((e) => e.classList.contains('hydrated')) ? done() : requestAnimationFrame(check));
					check();
				}).then(() => {
					let shadowNodes = 0, shadowAttrs = 0, roots = 0;
					for (const el of els) {
						const r = el.shadowRoot; if (!r) continue; roots++;
						const all = r.querySelectorAll('*');
						shadowNodes += all.length;
						for (const n of all) shadowAttrs += n.attributes.length;
					}
					return { light: document.querySelectorAll('body *').length, shadowNodes, shadowAttrs, roots };
				});
			}, { types, perType });
			console.log(sid, s.id, JSON.stringify(z));
			await page.close();
		}
	}
} finally { await browser.close(); servers.forEach((s) => s.kill()); }

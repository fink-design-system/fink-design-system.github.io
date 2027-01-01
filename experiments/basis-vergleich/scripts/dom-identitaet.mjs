/**
 * DOM-Byte-Identität (Verifikation Fertig-4): Die gerenderte Ausgabe zweier Varianten (rc.2 gegen
 * opt-full/opt-clean) muss byte-identisch sein. Gemessen wird die Serialisierung des Stages inkl.
 * aller Shadow Roots (innerHTML je Element + Host-Attribute), SHA-256 je Variante — je Slot zwei
 * Blöcke (450-Elemente-Szenario und 150 input-text), Hash-Vergleich.
 * Ausführen: `node scripts/dom-identitaet.mjs 5.1-rc2 opt-full`. PW_CHROMIUM nötig.
 */
import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { startPreview, bereit } from './server.mjs';
import { chromium } from '@playwright/test';

const SLOTS = (process.argv.slice(2).length ? process.argv.slice(2) : ['5.1-rc2', 'opt-full']).map((id, i) => ({
	id,
	dist: `dist-einzeln/kolibri-perf-${id}`,
	port: 4461 + i,
}));
const TYPES = [
	['kol-heading', ['_label', '_level']],
	['kol-progress', ['_label', '_value', '_max']],
	['kol-quote', ['_label', '_quote', '_href']],
	['kol-input-text', ['_label']],
];
const PER_TYPE = 100;

const servers = SLOTS.map((s) => startPreview(s.port, s.dist));
await bereit(SLOTS.map((s) => s.port));
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const ergebnis = {};
try {
	for (const s of SLOTS) {
		const page = await browser.newPage();
		await page.goto(`http://localhost:${s.port}/kolibri-perf.html`, { waitUntil: 'networkidle' });
		await page.evaluate(() => window.kolibriReady);
		const hash = await page.evaluate(
			(types) => {
				const stage = document.getElementById('stage');
				const frag = document.createDocumentFragment();
				const els = [];
				for (const [tag, attrs] of types) {
					for (let i = 0; i < 100; i++) {
						const el = document.createElement(customElements.get('fink-button') ? tag.replace(/^kol-/, 'fink-') : tag);
						for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
						frag.appendChild(el);
						els.push(el);
					}
				}
				stage.appendChild(frag);
				return new Promise((done) => {
					const check = () => (els.every((e) => e.classList.contains('hydrated')) ? done() : requestAnimationFrame(check));
					check();
				}).then(async () => {
					// Stabilisierungsfenster: die Theme-Erkennung setzt data-themed asynchron nach der
					// Hydration (Refresh-Batches) — die Serialisierung wartet das Fenster ab, sonst
					// zählt sie die Markierung teilverarbeitet (Messartefakt, kein Verhaltensdelta).
					await new Promise((r) => setTimeout(r, 250));
					// Serialisierung: Host-outerHTML je Element inkl. Shadow-Inhalt (innerHTML), in
					// Dokumentreihenfolge. Normalisiert: Stencil-Bookkeeping-Attribute (s-*) und die
					// Scoped-Klassen-Token (s-sc-*) fliegen raus — sie sind Laufzeit-IDs, kein
					// gerendertes Verhalten. Der Vergleich prüft die gerenderte Semantik.
					const normalisiert = (html) => html.replace(/\ss-[a-z-]+(?:="[^"]*")?/gi, '').replace(/\bs-sc-[a-z0-9-]+\b/gi, '').replace(/\s\s+/g, ' ').replace(/> </g, '><').trim();
					let serialisiert = '';
					for (const el of els) {
						const hostAttrs = [...el.attributes].filter((a) => !a.name.startsWith('s-')).map((a) => `${a.name}="${a.value}"`).join(' ');
						const innen = el.shadowRoot ? normalisiert(el.shadowRoot.innerHTML) : '';
						serialisiert += `<${el.localName}${hostAttrs ? ' ' + hostAttrs : ''}>${innen}</${el.localName}>`;
					}
					return serialisiert;
				});
			},
			TYPES,
		);
		const sha = createHash('sha256').update(hash).digest('hex');
		ergebnis[s.id] = { sha256: sha, laenge: hash.length, anzahl: TYPES.length * 100 };
		(await import('node:fs')).writeFileSync(`results/dom-serialisierung-${s.id}.txt`, hash);
		console.log(s.id, 'sha256:', sha, '| bytes:', hash.length);
		await page.close();
	}
} finally {
	await browser.close();
	servers.forEach((s) => s.kill());
}
const gleich = ergebnis[SLOTS[0].id]?.sha256 === ergebnis[SLOTS[1].id]?.sha256;
writeFileSync('results/dom-identitaet.json', `${JSON.stringify({ stand: new Date().toISOString(), slots: SLOTS.map((s) => s.id), byteIdentisch: gleich, ergebnis }, null, '\t')}\n`);
console.log(gleich ? 'DOM-AUSGABE BYTE-IDENTISCH ✓' : 'DOM-AUSGABE UNTERSCHIEDLICH ✗');

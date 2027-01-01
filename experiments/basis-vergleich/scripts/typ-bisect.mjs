/**
 * Komponenten-Bisect (Phase 2, Code-Bisect): Welcher Komponententyp trägt den Render-Rückstand von
 * 5.1.0-rc.2 gegenüber 4.5.0? Jeder Typ wird einzeln gemessen (150 Elemente, In-Process-Protokoll,
 * rotierende Reihenfolge, 3 Warmup verworfen) — der Rückstand je Typ zeigt die Komponente, deren
 * Quell-Diff die Ursache trägt. Kontrolldoppel 4.5-ctrl als Umgebungs-Gate ±5 %.
 *
 * Schreibt results/typ-bisect.json. Ausführen: `node scripts/typ-bisect.mjs 4.5 5.1-rc2`.
 * Nicht parallel zu anderen Messungen laufen lassen. PW_CHROMIUM für einen System-Browser.
 */
import { startPreview, bereit } from './server.mjs';
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';

const SLOTS = (process.argv.slice(2).length ? process.argv.slice(2) : ['4.5', '5.1-rc2', '4.5'])
	.map((id, i, arr) => ({ id, dist: `dist-einzeln/kolibri-perf-${id}`, port: 4431 + i, istCtrl: i === arr.length - 1 && arr[0] === id }));
const ROUNDS = Number.parseInt(process.env.ROUNDS ?? '13', 10);
const WARMUP = 3;
const PER_TYPE = 150;

// TYPEN=heading,input-text filtert die Einzelmessung (Bisect-Eingrenzung).
const typFilter = (process.env.TYPEN ?? '').split(',').filter(Boolean);
const EINZELTYPEN_BASIS = [
	['heading', [['kol-heading', ['_label', '_level']]]],
	['progress', [['kol-progress', ['_label', '_value', '_max']]]],
	['quote', [['kol-quote', ['_label', '_quote', '_href']]]],
	['button', [['kol-button', ['_label']]]],
	['badge', [['kol-badge', ['_label']]]],
	['input-text', [['kol-input-text', ['_label']]]],
];
const EINZELTYPEN = typFilter.length ? EINZELTYPEN_BASIS.filter(([name]) => typFilter.includes(name)) : EINZELTYPEN_BASIS;
if (!EINZELTYPEN.length) throw new Error('TYPEN-Filter ohne Treffer: ' + typFilter.join(','));

const raw = {};
let servers = [];
let browser = null;
try {
	// Server-Erzeugung und Bereitschafts-Wartung im try-Block: Ein Fehler hier darf keine
	// vite-preview-Waisen auf den Messports zurücklassen (die blockierten spätere Läufe).
	servers = SLOTS.map((s) => startPreview(s.port, s.dist));
	await bereit(SLOTS.map((s) => s.port));
	browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
	for (const [typ, types] of EINZELTYPEN) {
		raw[typ] = Object.fromEntries(SLOTS.map((s) => [s.id, []]));
		const pages = [];
		for (const s of SLOTS) {
			const page = await browser.newPage();
			await page.goto(`http://localhost:${s.port}/kolibri-perf.html`, { waitUntil: 'networkidle' });
			await page.evaluate(() => window.kolibriReady);
			pages.push({ s, page });
		}
		for (let round = 0; round < ROUNDS; round++) {
			for (let i = 0; i < pages.length; i++) {
				const { s, page } = pages[(i + round) % pages.length];
				const ms = await page.evaluate(
					async ({ types, perType }) => {
						const stage = document.getElementById('stage');
						const frag = document.createDocumentFragment();
						const els = [];
						for (const [tag, attrs] of types) {
							for (let j = 0; j < perType; j++) {
								const el = document.createElement(customElements.get('fink-button') ? tag.replace(/^kol-/, 'fink-') : tag);
								for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
								frag.appendChild(el);
								els.push(el);
							}
						}
						const t0 = performance.now();
						stage.appendChild(frag);
						await new Promise((done) => {
							const check = () => (els.every((e) => e.classList.contains('hydrated')) ? done() : requestAnimationFrame(check));
							check();
						});
						await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
						document.body.getBoundingClientRect();
						return performance.now() - t0;
					},
					{ types, perType: PER_TYPE },
				);
				raw[typ][s.id].push({ round, ms });
			}
		}
		for (const { page } of pages) await page.close();
	}
} finally {
	if (browser) await browser.close();
	servers.forEach((s) => s.kill());
}
const quantil = (list, p) => {
	const s = [...list].sort((a, b) => a - b);
	return s[Math.min(s.length - 1, Math.floor(s.length * p))];
};
const summary = {};
for (const [typ, bySlot] of Object.entries(raw)) {
	summary[typ] = {};
	for (const [id, blocks] of Object.entries(bySlot)) {
		const behalten = blocks.filter((b) => b.round >= WARMUP);
		summary[typ][id] = {
			bloecke: behalten.length,
			msProElement: +(quantil(behalten.map((b) => b.ms), 0.5) / PER_TYPE).toFixed(3),
			medianMs: quantil(behalten.map((b) => b.ms), 0.5),
			min: quantil(behalten.map((b) => b.ms), 0),
			max: quantil(behalten.map((b) => b.ms), 1),
		};
	}
}
// Gate: 4.5 gegen 4.5-ctrl
const gate = {};
for (const [typ, bySlot] of Object.entries(summary)) {
	const a = bySlot['4.5']?.medianMs;
	const c = bySlot['4.5-ctrl']?.medianMs;
	if (a && c) {
		const abw = Math.abs(a - c) / Math.min(a, c);
		gate[typ] = { abweichungProzent: +(abw * 100).toFixed(2), stabil: abw <= 0.05 };
	}
}
const stabil = Object.values(gate).every((g) => g.stabil);
writeFileSync('results/typ-bisect.json', `${JSON.stringify({ stand: new Date().toISOString(), runs: ROUNDS, warmup: WARMUP, perType: PER_TYPE, gate, summary, raw, gueltig: stabil }, null, '\t')}\n`);
if (!stabil) throw new Error('Umgebung instabil — Gate verletzt, Serie ungültig');
console.log('Typ          4.5 ms/El.   rc.2 ms/El.   Rückstand %   (Median, 10 Blöcke, Gate ok)');
const rueck = [];
for (const [typ, bySlot] of Object.entries(summary)) {
	const a = bySlot['4.5'].msProElement;
	const b = bySlot['5.1-rc2'].msProElement;
	rueck.push({ typ, a, b, delta: +(((b / a) - 1) * 100).toFixed(1) });
}
rueck.sort((x, y) => y.delta - x.delta);
for (const r of rueck) console.log(`${r.typ.padEnd(12)} ${String(r.a).padStart(8)}   ${String(r.b).padStart(8)}   ${r.delta >= 0 ? '+' : ''}${r.delta} %`);

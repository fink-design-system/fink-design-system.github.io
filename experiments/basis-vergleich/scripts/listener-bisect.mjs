/**
 * Listener-Bisect (Phase 2, Deltas-Bisect): Was kostet die Host-Events-Registrierung (ADR-021)?
 * Ein addEventListener-Wrapper zählt jede Registrierung und unterdrückt — je Slot umschaltbar über
 * ?skip=1 — alle Listener von Elementen im KoliBri-Kontext (im Shadow Root einer Komponente oder
 * kol-* / fink-*-Host). Im Messblock wird nicht interagiert, die Unterdrückung ist deshalb
 * verhaltensneutral: Die Differenz der Blockzeiten zwischen rc2-on und rc2-off ist der Direktbeitrag
 * der Listener-Registrierung zur Render-Differenz. Slots: 4.5 (Anker), rc2-on, rc2-off, 4.5-ctrl.
 *
 * Schreibt results/listener-bisect.json. Ausführen: `node scripts/listener-bisect.mjs`.
 * Nicht parallel zu anderen Messungen laufen lassen. PW_CHROMIUM für einen System-Browser.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { bereit, startPreview } from './server.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ROUNDS = Number.parseInt(process.env.ROUNDS ?? '13', 10);
const WARMUP = 3;
const PER_TYPE = 150;

const SLOTS = [
	{ id: '4.5', port: 4421 },
	{ id: 'rc2-on', dist: 'dist-einzeln/kolibri-perf-5.1-rc2', port: 4422 },
	{ id: 'rc2-off', dist: 'dist-einzeln/kolibri-perf-5.1-rc2', port: 4423, skip: true },
	{ id: '4.5-ctrl', dist: 'dist-einzeln/kolibri-perf-4.5', port: 4424 },
].map((s) => ({ ...s, dist: s.dist ?? 'dist-einzeln/kolibri-perf-4.5', buildKey: s.id === '4.5-ctrl' ? '4.5' : s.id.replace(/-on$|-off$/, '') }));

const WITHOUT_ICONS = [
	['kol-heading', ['_label', '_level']],
	['kol-progress', ['_label', '_value', '_max']],
	['kol-quote', ['_label', '_quote', '_href']],
];
const WITH_ICONS = [
	['kol-button', ['_label']],
	['kol-badge', ['_label']],
	['kol-input-text', ['_label']],
];
const SCENARIOS = [{ id: 'ohne', types: WITHOUT_ICONS }, { id: 'gemischt', types: [...WITHOUT_ICONS, ...WITH_ICONS] }];

for (const s of SLOTS) {
	if (!existsSync(resolve(root, s.dist, 'kolibri-perf.html'))) {
		const build = spawnSync('pnpm', ['exec', 'vite', 'build'], { cwd: root, env: { ...process.env, PAGES: 'kolibri-perf', KOLIBRI_BUILD: s.buildKey }, stdio: 'inherit' });
		if (build.status !== 0) throw new Error(`Build für ${s.id} fehlgeschlagen`);
	}
}

const servers = SLOTS.map((s) => startPreview(s.port, s.dist));
await bereit(SLOTS.map((s) => s.port));
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const raw = {};
try {
	for (const scenario of SCENARIOS) {
		raw[scenario.id] = Object.fromEntries(SLOTS.map((s) => [s.id, []]));
		const pages = [];
		for (const s of SLOTS) {
			const page = await browser.newPage();
			await page.addInitScript(
				({ skip }) => {
					globalThis.__lst = { aufgerufen: 0, registriert: 0, skipped: 0 };
					const orig = EventTarget.prototype.addEventListener;
					EventTarget.prototype.addEventListener = function (type, listener, options) {
						globalThis.__lst.aufgerufen++;
						const imShadow = this.getRootNode && this.getRootNode() instanceof ShadowRoot;
						const host = typeof this.localName === 'string' && /^(kol|fink)-/.test(this.localName);
						if (skip && (imShadow || host)) {
							globalThis.__lst.skipped++;
							return;
						}
						globalThis.__lst.registriert++;
						return orig.call(this, type, listener, options);
					};
				},
				{ skip: !!s.skip },
			);
			await page.goto(`http://localhost:${s.port}/kolibri-perf.html`, { waitUntil: 'networkidle' });
			await page.evaluate(() => window.kolibriReady);
			pages.push({ s, page });
		}
		for (let round = 0; round < ROUNDS; round++) {
			for (let i = 0; i < pages.length; i++) {
				const { s, page } = pages[(i + round) % pages.length];
				const wert = await page.evaluate(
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
						const vor = globalThis.__lst.registriert;
						const t0 = performance.now();
						stage.appendChild(frag);
						await new Promise((done) => {
							const check = () => (els.every((e) => e.classList.contains('hydrated')) ? done() : requestAnimationFrame(check));
							check();
						});
						await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
						document.body.getBoundingClientRect();
						const ms = performance.now() - t0;
						return { ms, registriert: globalThis.__lst.registriert - vor, skipped: globalThis.__lst.skipped, heapMb: undefined };
					},
					{ types: scenario.types, perType: PER_TYPE },
				);
				raw[scenario.id][s.id].push({ round, ...wert });
			}
		}
		for (const { page } of pages) await page.close();
	}
} finally {
	await browser.close();
	servers.forEach((s) => s.kill());
}

const quantil = (list, p) => {
	const s = [...list].sort((a, b) => a - b);
	return s[Math.min(s.length - 1, Math.floor(s.length * p))];
};
const summary = {};
for (const [sid, bySlot] of Object.entries(raw)) {
	summary[sid] = {};
	for (const [id, blocks] of Object.entries(bySlot)) {
		const behalten = blocks.filter((b) => b.round >= WARMUP);
		summary[sid][id] = {
			bloecke: behalten.length,
			ms: { min: quantil(behalten.map((b) => b.ms), 0), median: quantil(behalten.map((b) => b.ms), 0.5), max: quantil(behalten.map((b) => b.ms), 1) },
			registriertProElement: +(behalten.reduce((a, b) => a + b.registriert, 0) / behalten.length / (PER_TYPE * (sid === 'ohne' ? 3 : 6))).toFixed(2),
			skippedProElement: +(behalten.reduce((a, b) => a + b.skipped, 0) / behalten.length / (PER_TYPE * (sid === 'ohne' ? 3 : 6))).toFixed(2),
		};
	}
}
// Kontrolle der Umgebung: 4.5 gegen 4.5-ctrl — mehr als ±5 % heißt ungültige Serie (Notausstieg).
const gate = {};
for (const [sid, bySlot] of Object.entries(summary)) {
	const a = bySlot['4.5'].ms.median;
	const c = bySlot['4.5-ctrl'].ms.median;
	const abweichung = Math.abs(a - c) / Math.min(a, c);
	gate[sid] = { median4_5: a, median4_5ctrl: c, abweichungProzent: +(abweichung * 100).toFixed(2), stabil: abweichung <= 0.05 };
	if (!gate[sid].stabil) {
		writeFileSync(resolve(root, 'results/listener-bisect.json'), `${JSON.stringify({ stand: new Date().toISOString(), runs: ROUNDS, warmup: WARMUP, perType: PER_TYPE, gate, summary, raw, gueltig: false }, null, '\t')}\n`);
		throw new Error(`Umgebung instabil: 4.5-Median ${a.toFixed(1)} ms gegen Kontrolldoppel ${c.toFixed(1)} ms = ${gate[sid].abweichungProzent} % (> 5 %). Abbruch (Notausstieg).`);
	}
}
mkdirSync(resolve(root, 'results'), { recursive: true });
writeFileSync(resolve(root, 'results/listener-bisect.json'), `${JSON.stringify({ stand: new Date().toISOString(), runs: ROUNDS, warmup: WARMUP, perType: PER_TYPE, gate, summary, raw, gueltig: true }, null, '\t')}\n`);
for (const [sid, bySlot] of Object.entries(summary)) {
	console.log(`\n== ${sid} — Rendern ms: min / Median / max`);
	for (const [id, m] of Object.entries(bySlot)) {
		console.log(`${id.padEnd(10)} ${m.ms.min.toFixed(0).padStart(5)} ${m.ms.median.toFixed(0).padStart(5)} ${m.ms.max.toFixed(0).padStart(5)}   registriert/El. ${m.registriertProElement}   übersprungen/El. ${m.skippedProElement}`);
	}
	const a = bySlot['4.5'].ms.median;
	const on = bySlot['rc2-on']?.ms.median;
	const off = bySlot['rc2-off']?.ms.median;
	if (on && off) console.log(`rc2 on→off: ${(on - off).toFixed(1)} ms Differenz durch Listener-Unterdrückung; Regression rc2-on gegen 4.5: ${((on / a - 1) * 100).toFixed(1)} % → mit aus: ${((off / a - 1) * 100).toFixed(1)} %`);
}

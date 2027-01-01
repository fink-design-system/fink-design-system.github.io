/**
 * CPU-Profil-Differenz (Phase 1 des Optimierungsplans vom 01.01.2027): Welche Funktionen erklären die
 * Render-Differenz zwischen den KoliBri-Versionen? Setzt unminified Builds voraus (z. B. die Slots
 * 4.5-profile und rc2-profile, gebaut mit `stencil build --docs` ohne --prod) — in den minifizierten
 * Prod-Dists sind die Funktionsnamen unlesbar, die Absolutwerte dürfen nie aus Profil-Läufen stammen.
 *
 * Verfahren: je Slot und Szenario eine Seite; 2 Warmup-Blöcke, dann 3 Profiling-Blöcke; je Block startet
 * der CPU-Profiler vor dem Einfügen und stoppt nach der Hydration (Sampling 200 µs), Self-Time je
 * Funktion über die Sample-Sequenz und timeDeltas. Daneben laufen die Phase-Metriken (Stilberechnung,
 * Layout, Heap) wie in perf-inprocess. Szenarien: ohne (450 Elemente), gemischt (900), input (150
 * kol-input-text, isoliert den Form-Field-Anteil).
 *
 * Schreibt results/profil.json. Ausführen: `node scripts/profil.mjs 4.5-profile rc2-profile`.
 * Nicht parallel zu anderen Messungen laufen lassen.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { bereit, startPreview } from './server.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const WARMUP = 2;
const BLOCKS = 3;
const PER_TYPE = 150;
const SAMPLING_US = 200;

const mediane = (list) => {
	const s = [...list].sort((a, b) => a - b);
	return +(s[Math.floor(s.length / 2)] ?? 0).toFixed(1);
};

const SLOTS = (process.argv.slice(2).length ? process.argv.slice(2) : ['4.5-profile', 'rc2-profile'])
	.map((id, i) => ({ id, dist: `dist-einzeln/kolibri-perf-${id}`, port: 4355 + i }));

const WITHOUT_ICONS = [
	['kol-heading', { _label: 'Antrag auf Förderung', _level: '2' }],
	['kol-progress', { _label: 'Fortschritt', _value: '3', _max: '5' }],
	['kol-quote', { _label: 'Quelle', _quote: 'Barrierefreiheit ist kein Zusatz.', _href: '#' }],
];
const WITH_ICONS = [
	['kol-button', { _label: 'Speichern' }],
	['kol-badge', { _label: 'Neu' }],
	['kol-input-text', { _label: 'Name' }],
];
const SCENARIOS = [
	{ id: 'ohne', types: WITHOUT_ICONS },
	{ id: 'gemischt', types: [...WITHOUT_ICONS, ...WITH_ICONS] },
	{ id: 'input', types: [['kol-input-text', { _label: 'Name' }]] },
];

for (const s of SLOTS) {
	if (!existsSync(resolve(root, s.dist, 'kolibri-perf.html'))) {
		console.log(`Baue ${s.dist} (KOLIBRI_BUILD=${s.id}) …`);
		const env = { ...process.env, PAGES: 'kolibri-perf', KOLIBRI_BUILD: s.id };
		const build = spawnSync('pnpm', ['exec', 'vite', 'build'], { cwd: root, env, stdio: 'inherit' });
		if (build.status !== 0) throw new Error(`Build für ${s.id} fehlgeschlagen`);
	}
}

function profilKey(node) {
	const cf = node.callFrame;
	const datei = (cf.url || '').split('/').pop() || '?';
	return `${cf.functionName || '(anonym)'} @ ${datei}:${cf.lineNumber}`;
}

/** Self-Time je Funktion aus samples + timeDeltas (µs → ms). */
function selfTimeMs(profile) {
	const nodes = new Map(profile.nodes.map((n) => [n.id, n]));
	const self = new Map();
	for (let i = 0; i < profile.samples.length; i++) {
		const nodeId = profile.samples[i];
		const deltaMs = (profile.timeDeltas[i] ?? 0) / 1000;
		if (!nodes.has(nodeId)) continue;
		const key = profilKey(nodes.get(nodeId));
		self.set(key, (self.get(key) ?? 0) + deltaMs);
	}
	return self;
}

const servers = SLOTS.map((s) => startPreview(s.port, s.dist));
await bereit(SLOTS.map((s) => s.port));
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const raw = {};
try {
	for (const scenario of SCENARIOS) {
		raw[scenario.id] = {};
		const pages = [];
		for (const s of SLOTS) {
			const page = await browser.newPage();
			const cdp = await page.context().newCDPSession(page);
			await cdp.send('Performance.enable');
			await cdp.send('Profiler.enable');
			await cdp.send('Profiler.setSamplingInterval', { interval: SAMPLING_US });
			await page.goto(`http://localhost:${s.port}/kolibri-perf.html`, { waitUntil: 'networkidle' });
			await page.evaluate(() => window.kolibriReady);
			pages.push({ s, page, cdp });
		}
		for (const { s, page, cdp } of pages) {
			const messungen = [];
			const selfMs = new Map();
			const hits = new Map();
			for (let round = 0; round < WARMUP + BLOCKS; round++) {
				await page.evaluate(() => {
					const stage = document.getElementById('stage');
					if (stage) stage.innerHTML = '';
				});
				await cdp.send('HeapProfiler.collectGarbage');
				const metric = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
				const before = await metric();
				await cdp.send('Profiler.start');
				const ms = await page.evaluate(
					async ({ types, perType }) => {
						const stage = document.getElementById('stage');
						const fragment = document.createDocumentFragment();
						const all = [];
						for (const [tag, attrs] of types) {
							for (let i = 0; i < perType; i++) {
								const el = document.createElement(customElements.get('fink-button') ? tag.replace(/^kol-/, 'fink-') : tag);
								for (const [k, val] of Object.entries(attrs)) el.setAttribute(k, val);
								fragment.appendChild(el);
								all.push(el);
							}
						}
						const t0 = performance.now();
						stage.appendChild(fragment);
						await new Promise((done) => {
							const check = () => (all.every((el) => el.classList.contains('hydrated')) ? done() : requestAnimationFrame(check));
							check();
						});
						await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
						document.body.getBoundingClientRect();
						return performance.now() - t0;
					},
					{ types: scenario.types, perType: PER_TYPE },
				);
				const { profile } = await cdp.send('Profiler.stop');
				const after = await metric();
				for (const [key, msOfKey] of selfTimeMs(profile)) {
					selfMs.set(key, (selfMs.get(key) ?? 0) + msOfKey);
				}
				if (round >= WARMUP) {
					messungen.push({
						ms,
						recalcStyleMs: (after.RecalcStyleDuration - before.RecalcStyleDuration) * 1000,
						layoutMs: (after.LayoutDuration - before.LayoutDuration) * 1000,
						heapMb: after.JSHeapUsedSize / 1024 / 1024,
					});
				}
			}
			raw[scenario.id][s.id] = {
				blockzeiten: messungen.map((m) => m.ms),
				recalcStyleMs: mediane(messungen.map((m) => m.recalcStyleMs)),
				layoutMs: mediane(messungen.map((m) => m.layoutMs)),
				heapMb: mediane(messungen.map((m) => m.heapMb)),
				funktionen: Object.fromEntries([...selfMs.entries()].sort((a, b) => b[1] - a[1]).map(([key, ms]) => [key, +(ms / BLOCKS).toFixed(1)])),
			};
			await page.close();
		}
	}
} finally {
	await browser.close();
	servers.forEach((s) => s.kill());
}

mkdirSync(resolve(root, 'results'), { recursive: true });
writeFileSync(resolve(root, 'results/profil.json'), `${JSON.stringify({ stand: new Date().toISOString(), samplingUs: SAMPLING_US, warmup: WARMUP, blocks: BLOCKS, perType: PER_TYPE, raw }, null, '\t')}\n`);

// Bericht: Top-Differenzen je Szenario (Slot[1] minus Slot[0]).
const [basis, pruefling] = SLOTS.map((s) => s.id);
for (const scenario of SCENARIOS) {
	const a = raw[scenario.id][basis];
	const b = raw[scenario.id][pruefling];
	console.log(`\n== ${scenario.id} — Blockzeit Median: ${basis} ${mediane(a.blockzeiten)} ms, ${pruefling} ${mediane(b.blockzeiten)} ms | Stil ${a.recalcStyleMs} → ${b.recalcStyleMs} | Layout ${a.layoutMs} → ${b.layoutMs}`);
	const keys = new Set([...Object.keys(a.funktionen), ...Object.keys(b.funktionen)]);
	const diffs = [...keys]
		.map((key) => ({ key, delta: +(b.funktionen[key] ?? 0) - +(a.funktionen[key] ?? 0), neu: b.funktionen[key] ?? 0, alt: a.funktionen[key] ?? 0 }))
		.sort((x, y) => y.delta - x.delta);
	console.log(`Top ${Math.min(20, diffs.length)} Self-Time-Differenzen (ms je Block, ${pruefling} − ${basis}):`);
	for (const d of diffs.slice(0, 20)) {
		if (Math.abs(d.delta) < 0.2) break;
		console.log(`  ${d.delta >= 0 ? '+' : ''}${d.delta.toFixed(1)} ms  (${d.alt.toFixed(1)} → ${d.neu.toFixed(1)})  ${d.key}`);
	}
}

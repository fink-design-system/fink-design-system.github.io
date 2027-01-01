/**
 * Gegenmessung zu scripts/perf.mjs: dieselbe Messdefinition (Einfügen bis alle Elemente gezeichnet sind,
 * Stilberechnung, Layout, JS-Speicher), aber rotierende Reihenfolge je Runde, mehr Runden und Einzelwerte
 * mit Streuung. perf.mjs misst die Versionen immer in derselben Reihenfolge und gibt nur den Median aus;
 * dadurch sind seine Werte anfällig für Reihenfolge- und Last-Effekte. Die Seiten baut dieses Skript selbst
 * je .kolibri-Version (PAGES=kolibri-perf). Schreibt results/perf-gegenmessung.json. Ausführen:
 * `pnpm spike:perf:gegen`. Nicht parallel zu anderen Messungen laufen lassen.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { bereit, startPreview } from './server.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const RUNS = 15;
const PER_TYPE = 150;

const KEYS = ['4.5', '4.6', '4.8', '5.0', '5.1-rc1', '5.1-rc2'];
const VARIANTS = KEYS.map((key, i) => ({ id: key, dist: `dist-einzeln/kolibri-perf-${key}`, port: 4345 + i }));

function version(key) {
	return JSON.parse(readFileSync(resolve(root, '.kolibri', key, 'package.json'), 'utf8')).dependencies['@public-ui/components'];
}

function bauen(v) {
	if (existsSync(resolve(root, v.dist, 'kolibri-perf.html'))) return;
	console.log(`Baue KoliBri ${version(v.id)} (PAGES=kolibri-perf, KOLIBRI_BUILD=${v.id}) …`);
	const env = { ...process.env, PAGES: 'kolibri-perf', KOLIBRI_BUILD: v.id };
	const build = spawnSync('pnpm', ['exec', 'vite', 'build'], { cwd: root, env, stdio: 'inherit' });
	if (build.status !== 0) throw new Error(`Build für ${v.id} fehlgeschlagen`);
}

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
];

const quantil = (list, p) => {
	const s = [...list].sort((a, b) => a - b);
	return s[Math.min(s.length - 1, Math.floor(s.length * p))];
};

async function run(browser, v, types) {
	const page = await browser.newPage();
	const cdp = await page.context().newCDPSession(page);
	await cdp.send('Performance.enable');
	await page.goto(`http://localhost:${v.port}/kolibri-perf.html`, { waitUntil: 'networkidle' });
	await page.evaluate(() => window.kolibriReady);
	await cdp.send('HeapProfiler.collectGarbage');
	const metric = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
	const before = await metric();
	const ms = await page.evaluate(
		async ({ types, perType }) => {
			const stage = document.getElementById('stage');
			const fragment = document.createDocumentFragment();
			const all = [];
			for (const [tag, attrs] of types) {
				for (let i = 0; i < perType; i++) {
					// Ab dem fink-Präfix heißen die KoliBri-Elemente fink-*, ältere Messstände kol-*.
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
		{ types, perType: PER_TYPE },
	);
	await cdp.send('HeapProfiler.collectGarbage');
	const after = await metric();
	await page.close();
	return {
		ms,
		recalcStyleMs: (after.RecalcStyleDuration - before.RecalcStyleDuration) * 1000,
		layoutMs: (after.LayoutDuration - before.LayoutDuration) * 1000,
		heapMb: after.JSHeapUsedSize / 1024 / 1024,
	};
}

for (const v of VARIANTS) bauen(v);

const servers = VARIANTS.map((v) => startPreview(v.port, v.dist));
await bereit(VARIANTS.map((v) => v.port));
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const raw = {};
try {
	for (const scenario of SCENARIOS) {
		raw[scenario.id] = Object.fromEntries(VARIANTS.map((v) => [v.id, []]));
		for (let round = 0; round < RUNS; round++) {
			// In Runde r beginnt Variante r mod n, danach geht es der Reihe nach weiter.
			for (let i = 0; i < VARIANTS.length; i++) {
				const v = VARIANTS[(i + round) % VARIANTS.length];
				raw[scenario.id][v.id].push({ round, ...await run(browser, v, scenario.types) });
			}
		}
	}
} finally {
	await browser.close();
	servers.forEach((s) => s.kill());
}

const streuung = (list) => ({ min: quantil(list, 0), p25: quantil(list, 0.25), median: quantil(list, 0.5), p75: quantil(list, 0.75), max: quantil(list, 1) });
const summary = {};
for (const [sid, byVariant] of Object.entries(raw)) {
	summary[sid] = {};
	for (const [id, runs] of Object.entries(byVariant)) {
		summary[sid][id] = {
			ms: streuung(runs.map((r) => r.ms)),
			recalcStyleMs: streuung(runs.map((r) => r.recalcStyleMs)),
			layoutMs: streuung(runs.map((r) => r.layoutMs)),
			heapMb: streuung(runs.map((r) => r.heapMb)),
		};
	}
}
mkdirSync(resolve(root, 'results'), { recursive: true });
writeFileSync(resolve(root, 'results/perf-gegenmessung.json'), `${JSON.stringify({ stand: new Date().toISOString(), runs: RUNS, perType: PER_TYPE, summary, raw }, null, '\t')}\n`);
const f = (n) => n.toFixed(0).padStart(4);
for (const [sid, byVariant] of Object.entries(summary)) {
	console.log(`\n== ${sid} (${RUNS} Runden, rotierende Reihenfolge) — Rendern ms: min / p25 / Median / p75 / max`);
	for (const [id, s] of Object.entries(byVariant)) {
		console.log(`${version(id).padEnd(40)} ${f(s.ms.min)} ${f(s.ms.p25)} ${f(s.ms.median)} ${f(s.ms.p75)} ${f(s.ms.max)}   Stil ${f(s.recalcStyleMs.median)} ms  Layout ${f(s.layoutMs.median)} ms  Heap ${s.heapMb.median.toFixed(1)} MB`);
	}
}

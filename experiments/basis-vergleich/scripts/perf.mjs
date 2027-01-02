/**
 * Renderzeit, Stilberechnung und JS-Speicher mit vielen KoliBri-Komponenten auf einer Seite.
 * Fragen: Wie unterscheiden sich die KoliBri-Versionen von 4.5 bis 5.0.0? Was kostet die Gestaltung mit und
 * ohne Icon-CSS? Gemessen wird KoliBri pur: Kern, Default-Theme, keine Fink-Bestandteile — die Seiten baut
 * dieses Skript selbst je .kolibri-Version (PAGES=kolibri-perf). Schreibt results/perf.json und PERF.md.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { bereit, startPreview } from './server.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const RUNS = 7;
const PER_TYPE = 150;

/** Verglichene Versionen (Schlüssel aus kolibri-versions.mjs): der gzip-Höchststand, die Wende 4.6, die neueste 4.x-Fassung und die 5.0-Linie bis zur Fassung in Fink 0.10.1. */
const KEYS = ['4.5', '4.6', '4.8', '5.0', '5.1-rc1', '5.1-rc2', '5.1-rc4'];

const VARIANTS = KEYS.map((key, i) => ({ id: key, dist: `dist-einzeln/kolibri-perf-${key}`, port: 4335 + i }));

/** Komponenten ohne Icon-CSS im Default-Theme und Komponenten mit Icon-CSS. */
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
	{ id: 'ohne', name: 'Nur Komponenten ohne Icons', types: WITHOUT_ICONS },
	{ id: 'gemischt', name: 'Gemischt, mit und ohne Icons', types: [...WITHOUT_ICONS, ...WITH_ICONS] },
];

function bauen(v) {
	if (existsSync(resolve(root, v.dist, 'kolibri-perf.html'))) return;
	const manifest = JSON.parse(readFileSync(resolve(root, '.kolibri', v.id, 'package.json'), 'utf8'));
	console.log(`Baue KoliBri ${manifest.dependencies['@public-ui/components']} (PAGES=kolibri-perf, KOLIBRI_BUILD=${v.id}) …`);
	const env = { ...process.env, PAGES: 'kolibri-perf', KOLIBRI_BUILD: v.id };
	const build = spawnSync('pnpm', ['exec', 'vite', 'build'], { cwd: root, env, stdio: 'inherit' });
	if (build.status !== 0) throw new Error(`Build für ${v.id} fehlgeschlagen`);
}

const median = (list) => {
	const s = [...list].sort((a, b) => a - b);
	return s[Math.floor(s.length / 2)];
};

async function run(browser, v, scenario) {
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
					const el = document.createElement(tag);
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

/** Mit `--nur-ausgabe` nur PERF.md aus results/perf.json neu schreiben (ohne Messung). */
const nurAusgabe = process.argv.includes('--nur-ausgabe');
let results;
if (nurAusgabe) {
	results = JSON.parse(readFileSync(resolve(root, 'results/perf.json'), 'utf8')).results;
} else {
	results = await messen();
}

async function messen() {
	const servers = VARIANTS.map((v) => startPreview(v.port, v.dist));
	await bereit(VARIANTS.map((v) => v.port));
	const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
	const ergebnis = {};
	try {
		for (const scenario of SCENARIOS) {
			ergebnis[scenario.id] = {};
			for (const v of VARIANTS) {
				const runs = [];
				for (let i = 0; i < RUNS; i++) runs.push(await run(browser, v, scenario));
				ergebnis[scenario.id][v.id] = {
					ms: median(runs.map((r) => r.ms)),
					recalcStyleMs: median(runs.map((r) => r.recalcStyleMs)),
					layoutMs: median(runs.map((r) => r.layoutMs)),
					heapMb: median(runs.map((r) => r.heapMb)),
				};
			}
		}
	} finally {
		await browser.close();
		servers.forEach((s) => s.kill());
	}
	return ergebnis;
}

if (!nurAusgabe) {
	mkdirSync(resolve(root, 'results'), { recursive: true });
	writeFileSync(resolve(root, 'results/perf.json'), `${JSON.stringify({ stand: new Date().toISOString().slice(0, 10), runs: RUNS, perType: PER_TYPE, results }, null, '\t')}\n`);
}
const f = (n, d = 0) => n.toLocaleString('de-DE', { maximumFractionDigits: d, minimumFractionDigits: d });
const versions = (keys) => {
	const liste = [];
	for (const key of keys) {
		const manifest = JSON.parse(readFileSync(resolve(root, '.kolibri', key, 'package.json'), 'utf8'));
		liste.push(manifest.dependencies['@public-ui/components']);
	}
	return liste;
};
const names = versions(KEYS);
const gegenVorhanden = existsSync(resolve(root, 'results/perf-gegenmessung.json'));
const md = [
	'# Renderzeit mit vielen Komponenten',
	'',
	`Stand ${nurAusgabe ? JSON.parse(readFileSync(resolve(root, 'results/perf.json'), 'utf8')).stand : new Date().toISOString().slice(0, 10)}. Erzeugt mit \`pnpm spike:perf\`, nicht von Hand bearbeiten.`,
	'',
	`KoliBri pur (Kern, Default-Theme, ohne Fink), je Komponententyp ${PER_TYPE} Elemente, Median aus ${RUNS} Läufen,`,
	'Chromium ohne Drosselung. „Rendern“ ist die Zeit vom Einfügen bis alle Elemente fertig gezeichnet sind.',
	'„Stilberechnung“ und „Layout“ stammen aus dem Chrome-DevTools-Protokoll. „JS-Speicher“ ist der belegte',
	'JavaScript-Heap nach dem Rendern; darin liegen auch die CSS-Strings des Themes.',
	...(gegenVorhanden
		? [
				'Die Werte sind Medians aus fester Reihenfolge und anfällig für Reihenfolge- und Last-Effekte; die Gegenmessung',
				'mit rotierender Reihenfolge (`pnpm spike:perf:gegen`, results/perf-gegenmessung.json) zeigt Einzelwerte mit',
				'Streuspanne. Alle Diagramme: [results/dashboard.html](results/dashboard.html).',
			]
		: []),
	'',
];
for (const scenario of SCENARIOS) {
	const count = scenario.types.length * PER_TYPE;
	md.push(`## ${scenario.name} (${count} Elemente: ${scenario.types.map((t) => t[0]).join(', ')})`, '');
	md.push(`| | ${names.join(' | ')} |`, `| --- | ${names.map(() => '---:').join(' | ')} |`);
	md.push(`| Rendern | ${VARIANTS.map((v) => `${f(results[scenario.id][v.id].ms)} ms`).join(' | ')} |`);
	md.push(`| Stilberechnung | ${VARIANTS.map((v) => `${f(results[scenario.id][v.id].recalcStyleMs)} ms`).join(' | ')} |`);
	md.push(`| Layout | ${VARIANTS.map((v) => `${f(results[scenario.id][v.id].layoutMs)} ms`).join(' | ')} |`);
	md.push(`| JS-Speicher | ${VARIANTS.map((v) => `${f(results[scenario.id][v.id].heapMb, 1)} MB`).join(' | ')} |`, '');
}
writeFileSync(resolve(root, 'PERF.md'), md.join('\n'));
console.log(md.join('\n'));

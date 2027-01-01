/**
 * In-Process-Gegenmessung: Ist KoliBri 5.1.0-rc.2 langsamer beim Rendern als 4.5.0?
 * Auftrag vom 01.01.2027 (Vollumfang-Thread, Goal „rotierende In-Process-Messung").
 *
 * Unterschied zur Gegenmessung (perf-gegenmessung.mjs): dort lädt jeder Lauf die Seite neu
 * (Kaltstart) — die streuen laut Zielvorgabe um ±41 %. Hier bleibt die Seite je Slot und
 * Szenario die ganze Serie offen und nur die Elemente werden interleaved eingefügt und
 * wieder entfernt; die ersten WARMUP Blöcke je Slot sind Warmup und werden verworfen.
 * Ein Kontrolldoppel (4.5-ctrl, dieselbe Dist wie 4.5) prüft die Umgebung: liegen die
 * beiden 4.5-Mediane mehr als ±5 % auseinander, ist die Serie ungültig (Abbruch).
 * Schreibt results/perf-inprocess-5.1.json. Ausführen: `node scripts/perf-inprocess-5.1.mjs`.
 * Nicht parallel zu anderen Messungen laufen lassen.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { bereit, startPreview } from './server.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// Runden per ENV übersteuerbar (z. B. langsamer Messmaschine): ROUNDS=13 WARMUP=3 → 10 gewertete Blöcke.
const ROUNDS = Number.parseInt(process.env.ROUNDS ?? '15', 10);
const WARMUP = Number.parseInt(process.env.WARMUP ?? '3', 10);
if (!(Number.isInteger(ROUNDS) && ROUNDS > 0) || !(Number.isInteger(WARMUP) && WARMUP >= 0) || ROUNDS - WARMUP < 10) {
	throw new Error(`ROUNDS=${ROUNDS}/WARMUP=${WARMUP} unzulässig — mindestens 10 gewertete Blöcke nötig`);
}
const PER_TYPE = 150;

const SLOT_DIST = { '4.5': 'dist-einzeln/kolibri-perf-4.5', '5.0-rc0': 'dist-einzeln/kolibri-perf-5.0-rc0', '5.1-rc2': 'dist-einzeln/kolibri-perf-5.1-rc2' };
// Zusätzliche Slot-IDs über die Kommandozeile (Mess-Gate je Optimierungsschritt):
// `node scripts/perf-inprocess-5.1.mjs dev-baseline` — erwartet dist-einzeln/kolibri-perf-<id> und .kolibri/<id>.
const ZUSATZ = process.argv.slice(2);
const SLOTS = [
	{ id: '4.5', port: 4345 },
	{ id: '5.0-rc0', port: 4346 },
	{ id: '5.1-rc2', port: 4347 },
	{ id: '4.5-ctrl', dist: SLOT_DIST['4.5'], port: 4348 },
	...ZUSATZ.map((id, i) => ({ id, port: 4349 + i })),
].map((s) => ({ ...s, dist: s.dist ?? SLOT_DIST[s.id] ?? `dist-einzeln/kolibri-perf-${s.id}`, buildKey: s.id === '4.5-ctrl' ? '4.5' : s.id }));

function version(key) {
	return JSON.parse(readFileSync(resolve(root, '.kolibri', key, 'package.json'), 'utf8')).dependencies['@public-ui/components'];
}

// Start-Log der gebundenen Versionen: Die Vite-Alias-Falle (fehlt .kolibri/<key>, baut Vite still
// die gepinnte Fassung) ist sonst unsichtbar — jede gemessene Version wird hier benannt.
console.log('Gemessene Versionen:', SLOTS.map((s) => `${s.id} = ${version(s.id === '4.5-ctrl' ? '4.5' : s.id)}`).join(', '));
for (const s of SLOTS) {
	if (!existsSync(resolve(root, s.dist, 'kolibri-perf.html'))) {
		console.log(`Baue ${s.dist} (KOLIBRI_BUILD=${s.buildKey}) …`);
		const env = { ...process.env, PAGES: 'kolibri-perf', KOLIBRI_BUILD: s.buildKey };
		const build = spawnSync('pnpm', ['exec', 'vite', 'build'], { cwd: root, env, stdio: 'inherit' });
		if (build.status !== 0) throw new Error(`Build für ${s.id} fehlgeschlagen`);
	}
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

async function block(page, cdp, types) {
	const metric = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
	await page.evaluate(() => {
		const stage = document.getElementById('stage');
		if (stage) stage.innerHTML = '';
	});
	await cdp.send('HeapProfiler.collectGarbage');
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
	return {
		ms,
		recalcStyleMs: (after.RecalcStyleDuration - before.RecalcStyleDuration) * 1000,
		layoutMs: (after.LayoutDuration - before.LayoutDuration) * 1000,
		heapMb: after.JSHeapUsedSize / 1024 / 1024,
	};
}

const servers = SLOTS.map((s) => startPreview(s.port, s.dist));
await bereit(SLOTS.map((s) => s.port));
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const raw = {};
const leereBaseline = {};
try {
	for (const scenario of SCENARIOS) {
		raw[scenario.id] = Object.fromEntries(SLOTS.map((s) => [s.id, []]));
		const pages = [];
		for (const s of SLOTS) {
			const page = await browser.newPage();
			const cdp = await page.context().newCDPSession(page);
			await cdp.send('Performance.enable');
			await page.goto(`http://localhost:${s.port}/kolibri-perf.html`, { waitUntil: 'networkidle' });
			await page.evaluate(() => window.kolibriReady);
			await cdp.send('HeapProfiler.collectGarbage');
			const leer = await cdp.send('Performance.getMetrics');
			leereBaseline[`${scenario.id}/${s.id}`] = leer.metrics.find((m) => m.name === 'JSHeapUsedSize').value / 1024 / 1024;
			pages.push({ s, page, cdp });
		}
		for (let round = 0; round < ROUNDS; round++) {
			// In Runde r beginnt Slot r mod n, danach geht es der Reihe nach weiter — der Prüfling rotiert durch.
			for (let i = 0; i < pages.length; i++) {
				const { s, page, cdp } = pages[(i + round) % pages.length];
				const b = await block(page, cdp, scenario.types);
				raw[scenario.id][s.id].push({ round, ...b });
			}
		}
		for (const { page, cdp } of pages) {
			await page.evaluate(() => {
				const stage = document.getElementById('stage');
				if (stage) stage.innerHTML = '';
			});
			await cdp.send('HeapProfiler.collectGarbage');
			await page.close();
		}
	}
} finally {
	await browser.close();
	servers.forEach((s) => s.kill());
}

const streuung = (list) => ({ min: quantil(list, 0), p25: quantil(list, 0.25), median: quantil(list, 0.5), p75: quantil(list, 0.75), max: quantil(list, 1) });
const ELEMENTE = { ohne: WITHOUT_ICONS.length * PER_TYPE, gemischt: (WITHOUT_ICONS.length + WITH_ICONS.length) * PER_TYPE };
const summary = {};
for (const [sid, bySlot] of Object.entries(raw)) {
	summary[sid] = {};
	for (const [id, blocks] of Object.entries(bySlot)) {
		const behalten = blocks.filter((b) => b.round >= WARMUP);
		if (behalten.length < 10) throw new Error(`Nur ${behalten.length} Blöcke nach Warmup für ${id} (${sid})`);
		const medianMs = quantil(behalten.map((b) => b.ms), 0.5);
		summary[sid][id] = {
			bloecke: behalten.length,
			elemente: ELEMENTE[sid],
			ms: streuung(behalten.map((b) => b.ms)),
			recalcStyleMs: streuung(behalten.map((b) => b.recalcStyleMs)),
			layoutMs: streuung(behalten.map((b) => b.layoutMs)),
			heapMb: streuung(behalten.map((b) => b.heapMb)),
			heapEmptyMb: leereBaseline[`${sid}/${id}`],
			// Durchsatz: Elemente der Konfiguration geteilt durch den Median der Blockzeit.
			elementeProSekunde: Math.round((ELEMENTE[sid] / medianMs) * 1000),
		};
	}
}

// Kontrolle der Umgebung: dieselbe Version doppelt in der Serie (4.5 gegen 4.5-ctrl).
const gate = {};
for (const [sid, bySlot] of Object.entries(summary)) {
	const a = bySlot['4.5'].ms.median;
	const b = bySlot['4.5-ctrl'].ms.median;
	const abweichung = Math.abs(a - b) / Math.min(a, b);
	gate[sid] = { median4_5: a, median4_5ctrl: b, abweichungProzent: +(abweichung * 100).toFixed(2), stabil: abweichung <= 0.05 };
	if (!gate[sid].stabil) {
		writeFileSync(resolve(root, 'results/perf-inprocess-5.1.json'), `${JSON.stringify({ stand: new Date().toISOString(), runs: ROUNDS, warmup: WARMUP, perType: PER_TYPE, gate, summary, raw }, null, '\t')}\n`);
		throw new Error(`Umgebung instabil: 4.5-Median ${a.toFixed(1)} ms gegen Kontrolldoppel ${b.toFixed(1)} ms = ${gate[sid].abweichungProzent} % (> 5 %). Abbruch (Notausstieg).`);
	}
}

mkdirSync(resolve(root, 'results'), { recursive: true });
writeFileSync(resolve(root, 'results/perf-inprocess-5.1.json'), `${JSON.stringify({ stand: new Date().toISOString(), runs: ROUNDS, warmup: WARMUP, perType: PER_TYPE, gate, summary, raw }, null, '\t')}\n`);
const f = (n) => n.toFixed(0).padStart(4);
for (const [sid, bySlot] of Object.entries(summary)) {
	console.log(`\n== ${sid} (${bySlot['4.5'].bloecke} Blöcke nach ${WARMUP} Warmup, rotierende Reihenfolge, Kontrolldoppel ±5 % bestanden) — Rendern ms: min / p25 / Median / p75 / max`);
	for (const [id, m] of Object.entries(bySlot)) {
		console.log(
			`${id.padEnd(10)} ${f(m.ms.min)} ${f(m.ms.p25)} ${f(m.ms.median)} ${f(m.ms.p75)} ${f(m.ms.max)}   Stil ${m.recalcStyleMs.median.toFixed(0).padStart(3)} ms   Layout ${m.layoutMs.median.toFixed(0).padStart(3)} ms   Heap ${m.heapMb.median.toFixed(1).padStart(6)} MB   ${(m.elementeProSekunde).toLocaleString('de-DE')} El./s`,
		);
	}
	const a = bySlot['4.5'];
	const p = bySlot['5.1-rc2'];
	const delta = p.ms.median - a.ms.median;
	const innerhalb = p.ms.min <= a.ms.median && a.ms.max >= p.ms.median;
	console.log(`Delta 5.1.0-rc.2 − 4.5.0: ${delta.toFixed(1)} ms (${((delta / a.ms.median) * 100).toFixed(1)} %) — Median-Delta ${innerhalb ? 'INNERHALB' : 'AUSSERHALB'} der Streuspannen.`);
	// Gate für Mess-Stände (Schritt 0.2 des Optimierungsplans): ein Zusatz-Slot ist gültig, wenn sein
	// Median innerhalb ±5 % neben 5.1.0-rc.2 liegt (der Stand ändert die Renderzeit nicht).
	for (const id of ZUSATZ) {
		const z = bySlot[id];
		if (!z) continue;
		const d = Math.abs(z.ms.median - p.ms.median) / p.ms.median;
		console.log(`Gate ${id} gegen 5.1.0-rc.2: ${z.ms.median.toFixed(1)} vs ${p.ms.median.toFixed(1)} ms = ${(d * 100).toFixed(1)} % ${d <= 0.05 ? '✓ (±5 % bestanden)' : '✗ ÜBER ±5 % — Stand nicht als Basis gültig'}`);
	}
}

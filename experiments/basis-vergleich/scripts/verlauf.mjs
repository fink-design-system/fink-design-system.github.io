/**
 * Verlaufsmessung: die minimale KoliBri-Integrationsseite (kolibri-core.html, Kern, Default-Theme, ein Badge)
 * auf jeder KoliBri-Version von 4.0.3 bis 5.0.0. Nicht die npm-Paketgröße, sondern der reale
 * Seitenaufruf: baut jede Version (PAGES=kolibri-core, KOLIBRI_BUILD=<Schlüssel>), serviert sie und summiert
 * Skripte, Stylesheets und Schriften, die der Chromium beim Aufruf lädt (gzip je Antwort). Zusätzlich geprüft,
 * ob das Badge real funktioniert (hydratisiert, sichtbare Beschriftung, Konsolenfehler gezählt).
 *
 * Die Fink-Prüfseite (Tag-Eingabe und Datei-Upload) lässt sich nicht mehr auf älteren Versionen bauen: Im
 * npm-Paket @fink-ui/components ist KoliBri eingebündelt. Ihr Stand (@fink-ui 0.1.1 auf KoliBri 5.0.0-beta.3)
 * kommt aus results/ergebnis.json und erscheint nur als Referenzlinie im Diagramm; die historischen Messungen
 * der Fink-Prüfseite auf KoliBri 4.0 bis 4.7.0-rc.1 stehen in der Git-Historie dieses Verzeichnisses
 * (Stand 2026-11-24).
 *
 * Für die Integrationsseite wird zusätzlich Brotli nachgerechnet (Stufe 5, 4-MB-Fenster, Encoder von Node —
 * keine Server-Messung): Die Größe hängt am Kompressionsverfahren, weil gzip nur 32 KB zurücksehen kann.
 *
 * React Aria und Lion stehen als Referenz aus results/ergebnis.json (gleiche Vorgabe, dieselbe Prüfmethodik,
 * siehe `pnpm spike`). Das sind ganze Seiten mit zwei Komponenten, eine andere Messgröße als die
 * Integrationsseite. Schreibt results/verlauf.json, VERLAUF.md und results/chart.html.
 *
 * Voraussetzungen: `pnpm kolibri:versions`. Ausführen: `pnpm spike:verlauf`.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, constants, gzipSync } from 'node:zlib';
import { chromium } from '@playwright/test';
import { bereit, startPreview } from './server.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const gz = (buffer) => gzipSync(buffer).length;
/** Brotli je Antwort, wie es ein Server mit Brotli ausliefern könnte; Schriften sind schon komprimiert und bleiben unberücksichtigt. */
const br = (buffer) =>
	brotliCompressSync(buffer, {
		params: { [constants.BROTLI_PARAM_QUALITY]: 5, [constants.BROTLI_PARAM_LGWIN]: 22, [constants.BROTLI_PARAM_MODE]: constants.BROTLI_MODE_TEXT },
	}).length;
const kb = (n) => Math.round(n / 1024).toLocaleString('de-DE');

/** Versionen und ihre Build-Schlüssel, gelesen aus .kolibri/ (vorbereitet mit `pnpm kolibri:versions`). */
function versionen() {
	const rows = [];
	for (const key of readdirSync(resolve(root, '.kolibri')).sort()) {
		const manifest = JSON.parse(readFileSync(resolve(root, '.kolibri', key, 'package.json'), 'utf8'));
		rows.push({ key, version: manifest.dependencies['@public-ui/components'], dist: `dist-einzeln/kolibri-core-${key}` });
	}
	return rows;
}

function bauen(rows) {
	for (const row of rows) {
		if (existsSync(resolve(root, row.dist, 'kolibri-core.html'))) continue;
		console.log(`Baue KoliBri ${row.version} (PAGES=kolibri-core, KOLIBRI_BUILD=${row.key}) …`);
		const env = { ...process.env, PAGES: 'kolibri-core', KOLIBRI_BUILD: row.key };
		const build = spawnSync('pnpm', ['exec', 'vite', 'build'], { cwd: root, env, stdio: 'inherit' });
		if (build.status !== 0) throw new Error(`Build für ${row.version} fehlgeschlagen`);
	}
}

/**
 * Lädt eine Seite und sammelt die Antwortkörper von Skripten, Stylesheets und Schriften.
 * Mit `pruefen` zusätzlich: Konsolenfehler zählen und nachsehen, ob das Badge der Integrationsseite wirklich
 * gezeichnet ist (hydratisiert, Shadow Root, sichtbare Beschriftung).
 */
async function seiteLaden(browser, url, pruefen = false) {
	const page = await browser.newPage();
	const bodies = [];
	const konsolenfehler = [];
	page.on('response', async (response) => {
		const type = response.request().resourceType();
		if (['script', 'stylesheet', 'font'].includes(type)) {
			try {
				bodies.push({ type, body: await response.body() });
			} catch {
				/* Antwort ohne Inhalt */
			}
		}
	});
	if (pruefen) {
		// Die Anfrage des Browsers nach /favicon.ico ist kein Fehler der Seite.
		page.on('console', (message) => message.type() === 'error' && !message.location().url.endsWith('/favicon.ico') && konsolenfehler.push(message.text()));
		page.on('pageerror', (error) => konsolenfehler.push(error.message));
	}
	await page.goto(url, { waitUntil: 'networkidle', timeout: 120000 });
	await page.evaluate(() => document.fonts.ready);
	await page.waitForTimeout(1500);
	const gezeichnet = pruefen
		? await page.evaluate(() => {
				const badge = document.querySelector('kol-badge');
				if (!badge?.classList.contains('hydrated') || !badge.shadowRoot) return 'nicht hydratisiert';
				const text = [];
				const walk = (node) => {
					text.push(node.textContent ?? '');
					for (const el of node.querySelectorAll('*')) if (el.shadowRoot) walk(el.shadowRoot);
				};
				walk(badge.shadowRoot);
				return text.join(' ').includes(badge.getAttribute('_label') ?? '') ? 'ja' : 'ohne Beschriftung';
			})
		: null;
	await page.close();
	return { bodies, gezeichnet, konsolenfehler: konsolenfehler.length };
}

/** Größen einer geladenen Seite: minifiziert, gzip je Antwort, Brotli je Antwort (ohne Schriften). */
function groessen(bodies) {
	const ohneSchriften = bodies.filter((b) => b.type !== 'font');
	return {
		anfragen: bodies.length,
		minifiziert: bodies.reduce((n, b) => n + b.body.length, 0),
		gzip: bodies.reduce((n, b) => n + gz(b.body), 0),
		brotli: ohneSchriften.reduce((n, b) => n + br(b.body), 0),
	};
}

/** Lädt die Integrationsseite real, summiert die geladenen Bytes und prüft das Rendering. */
async function messen(browser, port) {
	return seiteLaden(browser, `http://localhost:${port}/kolibri-core.html`, true).then(({ bodies, gezeichnet, konsolenfehler: fehler }) => ({
		...groessen(bodies),
		gezeichnet,
		konsolenfehler: fehler,
	}));
}

function referenz() {
	const file = resolve(root, 'results/ergebnis.json');
	if (!existsSync(file)) return {};
	const data = JSON.parse(readFileSync(file, 'utf8'));
	const loaded = data.loaded ?? {};
	const namen = { 'react-aria': 'React Aria', lion: 'Lion', kolibri: data.code?.kolibri?.name ?? 'Fink (npm)' };
	const zeile = (id) => loaded[id] && { name: namen[id] ?? loaded[id].name ?? id, gesamtGzip: loaded[id].totalGzip, requests: loaded[id].requests };
	return { fink: zeile('kolibri'), 'react-aria': zeile('react-aria'), lion: zeile('lion') };
}

const DEZIMAL = (n) => Math.round(n / 1024);
/** Vorzeichenbehaftete Prozentangabe: „−76 %“ oder „+10 %“. */
const prozent = (von, bis) => `${bis > von ? '+' : '−'}${Math.round(Math.abs(bis / von - 1) * 100)} %`;

/** Veröffentlichungsdaten (npm), stehen auf der Diagramm-Achse. */
const VEROEFFENTLICHT = {
	'4.0.3': '2026-02-07',
	'4.1.4': '2026-04-28',
	'4.2.1': '2026-06-04',
	'4.3.0': '2026-08-04',
	'4.4.0': '2026-09-09',
	'4.5.0': '2026-10-09',
	'4.6.0': '2026-11-18',
	'4.7.0-rc.0': '2026-11-20',
	'4.7.0-rc.1': '2026-11-24',
	'4.7.0-rc.2': '2026-11-25',
	'4.7.0-rc.3': '2026-11-27',
	'5.0.0-beta.2': '2026-11-20',
	'5.0.0-beta.3': '2026-11-25',
	'5.0.0-beta.4': '2026-11-27',
	'4.7.0': '2026-12-17',
	'5.0.0-beta.5': '2026-12-06',
	'5.0.0-beta.6': '2026-12-06',
	'5.0.0-beta.7': '2026-12-10',
	'5.0.0-beta.8': '2026-12-15',
	'5.0.0-rc.0': '2026-12-17',
	'4.8.0': '2026-12-23',
	'5.0.0': '2026-12-24',
	'5.1.0-rc.1': '2026-12-30',
	'5.1.0-rc.2': '2026-12-31',
};
const datumKurz = (version) => (VEROEFFENTLICHT[version] ? new Date(VEROEFFENTLICHT[version]).toLocaleDateString('de-DE', { month: 'short', year: 'numeric' }) : '');

/** Selbstständiges Diagramm (inline SVG, ohne externe Abhängigkeiten): Verlauf der Integrationsseite mit Referenzlinien. */
function chart(rows, refs, spanne) {
	const W = 980;
	const H = 600;
	const pl = 76;
	const pr = 36;
	const pt = 108;
	const pb = 118;
	const gueltig = rows.filter((r) => r.integration?.gzip);
	// Hauptreihe ist „nur KoliBri selbst“: Integrationsseite (Kern, Default-Theme, ein Badge) je Version.
	const ig = (r) => r.integration.gzip ?? 0;
	const ib = (r) => r.integration.brotli ?? 0;
	const daten = gueltig.map((r) => ig(r));
	const hoch = gueltig[daten.indexOf(Math.max(...daten))];
	/** Neuester Stand nach Veröffentlichungsdatum (die Achse folgt Versionsnummern, die Linien laufen parallel). */
	const aktuell = gueltig
		.filter((r) => VEROEFFENTLICHT[r.version])
		.reduce((a, b) => (VEROEFFENTLICHT[b.version] >= VEROEFFENTLICHT[a.version] ? b : a));
	const refWerte = Object.entries(refs)
		.filter(([, r]) => r)
		.map(([id, r]) => ({ id, name: r.name, wert: r.gesamtGzip }));
	const max = Math.max(...daten, ...refWerte.map((r) => r.wert)) * 1.1;
	const x = (i) => pl + (i / (rows.length - 1)) * (W - pl - pr);
	const y = (v) => pt + (1 - v / max) * (H - pt - pb);
	const schritt = max > 1536000 ? 500 : max > 614400 ? 250 : 100; // Gitter in runden KB
	const gitter = [];
	for (let vk = 0; vk * 1024 <= max; vk += schritt) gitter.push(vk * 1024);
	const pfad = (werte) =>
		werte
			.map((v, i) => (v == null ? null : `${i === 0 || werte[i - 1] == null ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`))
			.filter(Boolean)
			.join(' ');
	const punkte = (werte, farbe) =>
		werte
			.map(
				(v, i) =>
					v == null
						? ''
						: `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4.5" fill="${farbe}"><title>${gueltig[i].version}: ${kb(v)} KB</title></circle>`,
			)
			.join('');
	// Wertelabels nur an signifikanten Stellen: erster und letzter Punkt, Höchststand, und jeweils,
	// wenn sich die Größe gegenüber dem vorherigen Punkt um mehr als 2 Prozent ändert.
	const signifikant = daten.map((v, i) => i === 0 || i === daten.length - 1 || v >= Math.max(...daten) || (i > 0 && daten[i - 1] != null && Math.abs(v / daten[i - 1] - 1) > 0.02));
	const beschriftung = daten
		.map((v, i) =>
			signifikant[i]
				? `<text x="${x(i).toFixed(1)}" y="${(y(v) - 13).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0b3d8f">${kb(v)}</text>`
				: '',
		)
		.join('');
	const achse = gueltig
		.map(
			(r, i) =>
				`<text x="${x(i).toFixed(1)}" y="${H - pb + 24}" text-anchor="end" font-size="12" fill="#4a5560" transform="rotate(-38 ${x(i).toFixed(1)} ${H - pb + 24})">${r.version.replace(/-rc\.(\d+)/, ' rc$1').replace(/-beta\.(\d+)/, ' beta$1')}</text>` +
				`<text x="${x(i).toFixed(1)}" y="${H - pb + 46}" text-anchor="end" font-size="11" fill="#88929c" transform="rotate(-38 ${x(i).toFixed(1)} ${H - pb + 46})">${datumKurz(r.version)}</text>`,
		)
		.join('');
	const referenzen = refWerte
		.map(
			(r, i) =>
				`<line x1="${pl}" y1="${y(r.wert).toFixed(1)}" x2="${W - pr}" y2="${y(r.wert).toFixed(1)}" stroke="#88929c" stroke-width="1.4" stroke-dasharray="7 5" />` +
				// Beschriftung unter der zweiten Version von links: dort verläuft die Kurve weit oben, die Stelle ist frei.
				`<text x="${x(1).toFixed(1)}" y="${(i % 2 === 0 ? y(r.wert) - 7 : y(r.wert) + 17).toFixed(1)}" text-anchor="middle" font-size="12" fill="#68727c">${r.name}: ${kb(r.wert)} KB</text>`,
		)
		.join('');
	const gitterStriche = gitter
		.map(
			(v) =>
				`<line x1="${pl}" y1="${y(v).toFixed(1)}" x2="${W - pr}" y2="${y(v).toFixed(1)}" stroke="#e4e9ee" stroke-width="1" />` +
				`<text x="${pl - 10}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="#68727c">${DEZIMAL(v)}</text>`,
		)
		.join('');
	const legende = [
		{ farbe: '#0b57d0', text: 'nur KoliBri selbst: Kern, Default-Theme, ein Badge', gestrichelt: false },
		...refWerte.map((r) => ({ farbe: '#88929c', text: `${r.name}: ganze Seite, 2 Komponenten (andere Messgröße)`, gestrichelt: true })),
	]
		.map((l, i) => {
			const rx = pl + (i % 2) * 440;
			const ry = pt - 46 - Math.floor(i / 2) * 20;
			return (
				`<line x1="${rx}" y1="${ry}" x2="${rx + 30}" y2="${ry}" stroke="${l.farbe}" stroke-width="2.6" ${l.gestrichelt ? 'stroke-dasharray="7 5"' : ''} />` +
				`<text x="${rx + 38}" y="${ry + 4}" font-size="12.5" fill="#1f2933">${l.text}</text>`
			);
		})
		.join('');
	return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>KoliBri ${spanne}: geladene Größe im realen Seitenaufruf</title>
<style>
	body { font-family: system-ui, sans-serif; margin: 2rem auto; max-width: 1020px; color: #1f2933; padding: 0 1rem; }
	h1 { font-size: 1.35rem; } h2 { font-size: 1.05rem; } p, li { font-size: 0.92rem; line-height: 1.55; }
	svg { width: 100%; height: auto; }
	td, th { font-size: 0.88rem; padding: 0.25rem 0.6rem; text-align: right; } th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>KoliBri ${spanne}: Einbindungsgröße im realen Seitenaufruf</h1>
<p>Was KoliBri selbst lädt: KoliBri-Kern, Default-Theme und ein Badge, ohne Fink und ohne React — dieselbe
Prüfstand-Seite je Version, real aufgerufen im Chromium. Skripte, Stylesheets und Schriften, gzip je Antwort.
Die Größe hängt am Kompressionsverfahren; dieselben Antworten unter Brotli stehen in
<a href="../VERLAUF.md">VERLAUF.md</a>. Die gestrichelten Linien sind <strong>keine gleiche Messgröße</strong>:
ganze Seiten mit zwei Komponenten (Fink 0.1.1 auf KoliBri 5.0.0-beta.3, React Aria, Lion), einschließlich
Laufzeit, Anwendungscode und Gestaltung. Die Fink-Prüfseite lässt sich nicht mehr auf älteren Versionen bauen,
denn im npm-Paket ist KoliBri eingebündelt; ihr Stand steht in <a href="../ERGEBNIS.md">ERGEBNIS.md</a>.</p>
<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Liniendiagramm: von KoliBri selbst geladene Größe (gzip, KB) je Version, Höchststand bei ${hoch.version} mit ${kb(ig(hoch))} KB, neuester Stand ${aktuell.version} mit ${kb(ig(aktuell))} KB; Referenzlinien Fink, React Aria und Lion als ganze Seiten mit zwei Komponenten">
	${legende}${gitterStriche}
	<text x="${pl - 10}" y="${pt - 16}" text-anchor="end" font-size="12" fill="#68727c">KB</text>
	${referenzen}
	<path d="${pfad(daten)}" fill="none" stroke="#0b57d0" stroke-width="2.6" />
	${punkte(daten, '#0b57d0')}${beschriftung}${achse}
</svg>
<h2>Befund</h2>
<p><strong>Vom Höchststand ${hoch.version} (${kb(ig(hoch))} KB) auf den neuesten Stand ${aktuell.version} (${kb(ig(aktuell))} KB):
gzip ${prozent(ig(hoch), ig(aktuell))}, Brotli ${prozent(ib(hoch), ib(aktuell))}.</strong>
Gegenüber ${gueltig[0].version}: gzip ${prozent(ig(gueltig[0]), ig(aktuell))}, Brotli ${prozent(ib(gueltig[0]), ib(aktuell))}.
Minifiziert lädt die Seite ${kb(gueltig[0].integration.minifiziert)} KB in ${gueltig[0].version} und
${kb(aktuell.integration.minifiziert)} KB in ${aktuell.version}.
Woher der Unterschied zwischen ${gueltig[0].version} und ${aktuell.version} kommt, zeigt der
<a href="../KERN-VERGLEICH.md">Kern-Vergleich</a>. Gleiche Prüfstand-Seite in allen Spalten — jede Differenz kommt aus
KoliBri. Brotli ist nachgerechnet, nicht am Server gemessen.</p>
</body>
</html>
`;
}

/** Mit `--ausgabe` nur VERLAUF.md und results/chart.html aus results/verlauf.json neu schreiben (ohne Messung). */
const nurAusgabe = process.argv.includes('--ausgabe');
let zeilen, refs;
let stand = new Date().toISOString().slice(0, 10);
if (nurAusgabe) {
	({ stand, versionen: zeilen, referenz: refs } = JSON.parse(readFileSync(resolve(root, 'results/verlauf.json'), 'utf8')));
	console.log('Schreibe VERLAUF.md und results/chart.html aus results/verlauf.json neu (--ausgabe).');
} else {
	const rows = versionen();
	zeilen = [];
	const ports = {};
	let port = 4331;
	for (const row of rows) ports[row.dist] = port++;
	bauen(rows);
	mkdirSync(resolve(root, 'results'), { recursive: true });

	const servers = Object.entries(ports).map(([dist, p]) => startPreview(p, dist));
	await bereit(Object.values(ports));
	const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
	try {
		for (const row of rows) {
			console.log(`Messe KoliBri ${row.version} …`);
			try {
				zeilen.push({ ...row, integration: await messen(browser, ports[row.dist]) });
			} catch (fehler) {
				zeilen.push({ ...row, fehler: String(fehler) });
			}
		}
	} finally {
		await browser.close();
		servers.forEach((s) => s.kill());
	}

	refs = referenz();
	writeFileSync(
		resolve(root, 'results/verlauf.json'),
		`${JSON.stringify(
			{
				stand,
				methode: 'reale Seitenaufrufe im Chromium, Skripte/Stylesheets/Schriften je Antwort komprimiert: gzip und Brotli (nachgerechnet, Stufe 5); Integrationsseite kolibri-core.html auf Ausgabe geprüft',
				versionen: zeilen,
				referenz: refs,
			},
			null,
			'\t',
		)}\n`,
	);
}

const gemessen = zeilen.filter((r) => !r.fehler && r.integration?.gzip);
const erste = gemessen[0];
const letzte = gemessen.at(-1);
/** Neuester Stand nach Veröffentlichungsdatum — die Achse folgt Versionsnummern, zeitlich laufen 4.7 und 5.x parallel. */
const neuesterStand = gemessen
	.filter((r) => VEROEFFENTLICHT[r.version])
	.reduce((a, b) => (VEROEFFENTLICHT[b.version] >= VEROEFFENTLICHT[a.version] ? b : a));
/** gzip und Brotli der Integrationsseite; erkennt auch die Feldnamen älterer Messungen. */
const ig = (r) => r.integration.gzip ?? r.integration.gesamtGzip ?? 0;
const ib = (r) => r.integration.brotli ?? 0;
const im = (r) => r.integration.minifiziert ?? 0;
const hochIntegration = gemessen.reduce((a, b) => (ig(b) > ig(a) ? b : a));
/** Letzte Version ohne Vorabkennung: das ist die stabile Fassung. */
const stabil = gemessen.filter((r) => !r.version.includes('-')).at(-1);

const md = [
	`# KoliBri-Verlauf ${erste.version} bis ${letzte.version}: Einbindungsgröße`,
	'',
	`Stand ${stand}. Erzeugt mit \`pnpm spike:verlauf\`, nicht von Hand bearbeiten.`,
	'',
	'Was KoliBri selbst beim Seitenaufruf lädt: KoliBri-Kern, Default-Theme und ein `kol-badge`, ohne Fink und',
	'ohne React (Integrationsseite `kolibri-core.html`), dieselbe Seite je Version, real aufgerufen im Chromium.',
	'Je Version ist geprüft, dass das Badge gezeichnet ist (hydratisiert, sichtbare Beschriftung). Summiert sind',
	'Skripte, Stylesheets und Schriften, je Antwort komprimiert — jede Differenz kommt aus KoliBri.',
	'',
	'**Die Größe hängt vom Kompressionsverfahren ab.** gzip kann 32 KB zurücksehen. Kopien, die weiter auseinander',
	'liegen, kosten deshalb unter gzip jede erneut. Brotli sucht in einem größeren Fenster und findet sie. Die',
	'Brotli-Werte sind mit den Encodern von Node nachgerechnet (Stufe 5), nicht an einem Server gemessen; welche',
	'Verfahren reale Server ausliefern, ist nicht erhoben. Vom Verfahren unabhängig ist nur die minifizierte Menge,',
	'die der Browser verarbeiten muss.',
	'',
	'Versionen: neueste Veröffentlichung je Minor, für die components und theme-default beide erschienen sind',
	'(theme-default fehlt für 4.0.4, 4.1.5 und 4.3.1), dazu die 5.0-Betas ab beta.2. Frühere 5.x-Schnappschüsse',
	'(alpha.0, beta.0, beta.1, 5.1.0-rc.0) wurden einmal gemessen und aus der Matrix genommen — sie spiegeln',
	'Einzelzustände wider, keine Versionslinie; das Ergebnis steht in [ERKENNTNISSE.md](ERKENNTNISSE.md).',
	`Der neueste Stand ist ${neuesterStand.version} (${new Date(VEROEFFENTLICHT[neuesterStand.version]).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })}). Diagramm:`,
	'[results/chart.html](results/chart.html).',
	`Warum ${neuesterStand.version} mehr lädt als ${erste.version}: [KERN-VERGLEICH.md](KERN-VERGLEICH.md).`,
	'',
	'## Nur KoliBri selbst (Integrationsseite)',
	'',
	'| KoliBri | geladen (gzip) | minifiziert | Brotli | Anfragen | Badge gezeichnet | Konsolenfehler |',
	'| --- | ---: | ---: | ---: | ---: | --- | ---: |',
];
for (const r of zeilen) {
	if (r.fehler || !r.integration) md.push(`| ${r.version} | – | – | – | – | – | – |`);
	else {
		const fehler = r.integration.konsolenfehler ? `, ${r.integration.konsolenfehler} Fehler` : '';
		const badge = r.integration.gezeichnet === 'ja' ? `ja${fehler}` : `${r.integration.gezeichnet ?? 'nicht geprüft'}${fehler}`;
		md.push(`| ${r.version} | ${kb(ig(r))} KB | ${kb(im(r))} KB | ${r.integration.brotli ? `${kb(ib(r))} KB` : '–'} | ${r.integration.anfragen} | ${badge} | ${r.integration.konsolenfehler ?? '–'} |`);
	}
}
md.push('', '### Referenzen', '', 'Ganze Prüfseiten derselben Vorgabe aus [ERGEBNIS.md](ERGEBNIS.md): Bibliothek mit Laufzeit, Anwendungscode und Gestaltung.', 'Das ist **eine andere Messgröße** als die Integrationsseite.');
for (const [, r] of Object.entries(refs)) {
	if (r) md.push(`- ${r.name}: ${kb(r.gesamtGzip)} KB gzip (${r.requests} Anfragen)`);
}
md.push(
	'',
	`**Befund:** Der Höchststand liegt bei ${hochIntegration.version}: ${kb(ig(hochIntegration))} KB gzip, ${kb(ib(hochIntegration))} KB Brotli, ${kb(im(hochIntegration))} KB minifiziert.`,
	`Der neueste Stand ${neuesterStand.version} (Veröffentlichung ${datumKurz(neuesterStand.version)}) lädt ${kb(ig(neuesterStand))} KB gzip (${prozent(ig(hochIntegration), ig(neuesterStand))}), ${kb(ib(neuesterStand))} KB Brotli (${prozent(ib(hochIntegration), ib(neuesterStand))}), ${kb(im(neuesterStand))} KB minifiziert (${prozent(im(hochIntegration), im(neuesterStand))}).`,
	`Die stabile Fassung der Messreihe ist ${stabil.version} mit ${kb(ig(stabil))} KB gzip (${prozent(ig(hochIntegration), ig(stabil))}); ${neuesterStand.version.includes('-') ? `${neuesterStand.version} ist eine Vorabversion` : 'die neueste Version ist stabil'}.`,
	`Gegenüber ${erste.version}: gzip ${prozent(ig(erste), ig(neuesterStand))}, Brotli ${prozent(ib(erste), ib(neuesterStand))}, minifiziert ${prozent(im(erste), im(neuesterStand))}.`,
	`Woher der Unterschied kommt, zeigt der [Kern-Vergleich](KERN-VERGLEICH.md).`,
	'',
	'## Verlauf als Diagramm',
	'',
	'Diagramm (inline SVG, ohne externe Abhängigkeiten): [results/chart.html](results/chart.html), alle Ergebnisblöcke als',
	'[Dashboard](results/dashboard.html). Dieselben Werte:',
	'',
	'```mermaid',
	'xychart-beta',
	`\ttitle "Nur KoliBri selbst geladen, Integrationsseite (KB)"`,
	`\tx-axis [${gemessen.map((r) => `"${r.version}"`).join(', ')}]`,
	'\ty-axis "KB" 0 --> ' + (Math.ceil(Math.max(...gemessen.map((r) => ig(r))) / 250000) * 250 || 250) + '',
	`\tline "gzip" [${gemessen.map((r) => DEZIMAL(ig(r))).join(', ')}]`,
	`\tline "Brotli" [${gemessen.map((r) => DEZIMAL(ib(r))).join(', ')}]`,
	'```',
	'',
	'## Anhang: die Fink-Prüfseite im Verlauf',
	'',
	'Die Fink-Prüfseite (Tag-Eingabe und Datei-Upload, identischer Code) lässt sich nicht mehr auf älteren Versionen',
	'messen: Im npm-Paket `@fink-ui/components` ist KoliBri eingebündelt und nicht austauschbar. Ihr aktueller Stand',
	`(Fink 0.1.1 auf KoliBri 5.0.0-beta.3) steht in [ERGEBNIS.md](ERGEBNIS.md); die historischen Messungen auf`,
	'KoliBri 4.0.3 bis 4.7.0-rc.1 (514 bis 2.350 KB gzip) stehen im Git-Stand dieses Verzeichnisses vom 24.11.2026.',
	'',
);
writeFileSync(resolve(root, 'VERLAUF.md'), md.join('\n'));
writeFileSync(
	resolve(root, 'results/chart.html'),
	chart(gemessen, refs, `${erste.version.split('.').slice(0, 2).join('.')}–${letzte.version.split('.').slice(0, 2).join('.')}`),
);
console.log(md.join('\n'));

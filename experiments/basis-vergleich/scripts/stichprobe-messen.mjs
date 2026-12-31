/**
 * Misst die Stichprobe: eigenen Code je Komponente und Variante (Zeilen ohne Leerzeilen und Kommentare,
 * erst nach einheitlicher Formatierung), Prüfergebnisse aus drei Läufen ohne Retries (Kategorien und
 * Stabilität) und beim Seitenaufruf geladene Bytes (Skripte und Stylesheets, Schriften getrennt).
 * Schreibt results/stichprobe.json und STICHPROBE.md. Voraussetzung: `pnpm stichprobe:build` und drei
 * `LAUF=1..3 pnpm stichprobe:test` Läufe sind gelaufen.
 *
 * Messstand des Fink-Codes ist der Tag v0.12.0 des privaten Monorepos — dieselbe Quelle wie die
 * npm-Pakete 0.12.0, die die Fink-Seiten laden.
 */
import { finkThemeAnteil } from './fink-theme-anteil.mjs';
import { execFile } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { gzipSync } from 'node:zlib';
import { chromium } from '@playwright/test';
import { bereit, startPreview } from './server.mjs';
import { countFiles, countLocalesText, countText } from './zeilen.mjs';
import { BESTAND, KOMPONENTEN, PAAR, SEITEN, VARIANTEN, ART_FOLGE } from '../stichprobe.manifest.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const finkRepo = process.env.FINK_REPO ?? resolve(root, '../../../component-library');
const FINK_TAG = process.env.FINK_TAG ?? 'v0.12.0';
const gitShow = promisify(execFile);

/** Quelletext einer Datei aus dem privaten Monorepo am Messstand-Tag. */
const gitQuelle = {};
async function finkText(pfad) {
	gitQuelle[pfad] ??= (await gitShow('git', ['show', `${FINK_TAG}:packages/components/src/${pfad}`], { cwd: finkRepo, maxBuffer: 1024 * 1024 * 10 })).stdout;
	return gitQuelle[pfad];
}

/** Eigenen Code zählen: Fink-Quellen aus dem Tag (formatiert wie der Rest), Nachbauten aus src. */
async function zähle(variante, dateien, { finkTexte, finkHelfer } = {}) {
	if (variante === 'fink') {
		const totals = { logic: 0, style: 0, files: [] };
		for (const d of dateien) {
			const c = countText(await finkText(d), d);
			totals.logic += c.logic;
			totals.style += c.style;
			totals.files.push({ file: `fink@${FINK_TAG}:${d}`, ...c });
		}
		// Theme-Anteil der Komponenten (seit 0.9 im Theme-Paket, siehe fink-theme-anteil.mjs).
		const themeCss = await finkThemeAnteil(finkRepo, FINK_TAG);
		for (const name of new Set(dateien.map((d) => d.match(/^components\/([^/]+)\//)?.[1]).filter(Boolean))) {
			if (!themeCss[name]) continue;
			const c = countText(themeCss[name], `${name}.theme.css`);
			totals.logic += c.logic;
			totals.style += c.style;
			totals.files.push({ file: `fink@${FINK_TAG}:theme-default FINK-${name.toUpperCase()}`, ...c });
		}
		if (finkTexte) {
			const text = await finkText('i18n/locales.ts');
			const de = text.slice(text.indexOf('export const de'), text.indexOf('export const en'));
			const textzeilen = countLocalesText(de, finkTexte);
			totals.logic += textzeilen;
			totals.files.push({ file: `fink@${FINK_TAG}:i18n/locales.ts (deutsche Texte)`, logic: textzeilen, style: 0 });
		}
		totals.total = totals.logic + totals.style;
		return totals;
	}
	if (!dateien?.length) return undefined;
	const totals = await countFiles(dateien.map((d) => resolve(root, 'src', d)));
	return totals;
}

/** Eigener Code je Komponente und Variante. */
async function code() {
	const out = {};
	for (const k of KOMPONENTEN) {
		out[k.id] = { fink: k.fink ? await zähle('fink', k.fink.dateien, { finkTexte: k.fink.texte }) : null };
		for (const [variante, dateien] of Object.entries(k.dateien)) {
			out[k.id][variante] = await zähle(variante, dateien);
		}
	}
	// Frühere Prüfseite (Tag-Eingabe und Datei-Upload als Paar, eine Seite, gemeinsame Dateien).
	out['paar'] = { fink: await zähle('fink', PAAR.fink.dateien, { finkTexte: PAAR.fink.texte }) };
	for (const [variante, dateien] of Object.entries(PAAR.dateien)) {
		out['paar'][variante] = variante === 'fink' ? await zähle('fink', PAAR.fink.dateien, { finkTexte: PAAR.fink.texte }) : await zähle(variante, dateien);
	}
	return out;
}

const PORT = 4392; // frei nach den Vorgaben in ERKENNTNISSE.md

/** Lädt eine Seite und summiert Skripte, Stylesheets und Schriften getrennt (gzip je Gruppe). */
async function messen(browser, url) {
	const page = await browser.newPage();
	const bodies = [];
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
	await page.goto(url, { waitUntil: 'networkidle' });
	await page.evaluate(() => document.fonts.ready);
	await page.waitForTimeout(1200);
	await page.close();
	const gz = (filter) => bodies.filter(filter).reduce((n, b) => n + gzipSync(b.body).length, 0);
	return {
		anfragen: bodies.length,
		gzip: gz(() => true),
		skripte: gz((b) => b.type === 'script'),
		styles: gz((b) => b.type === 'stylesheet'),
		schriften: gz((b) => b.type === 'font'),
	};
}

async function geladen() {
	// Eigener Build je Seite (scripts/je-seite-bauen.mjs), damit keine Seite Code einer anderen mitlädt.
	const server = startPreview(PORT, 'dist-je-seite');
	await bereit([PORT]);
	const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
	const out = {};
	try {
		for (const seite of SEITEN) {
			const url = `http://localhost:${PORT}/${seite.pfad}.html`;
			out[seite.pfad] = { variante: seite.variante, leer: !!seite.leer, paar: !!seite.paar, alle: !!seite.alle, ...(await messen(browser, url)) };
		}
	} finally {
		await browser.close();
		server.kill();
	}
	return out;
}

const GRÜNDE = ['baustein-fehlt', 'pruefstand-grenze', 'abweichung'];

/**
 * Prüfergebnisse aus den drei Läufen ohne Retries. Kategorien je Test:
 * - bestanden: alle Läufe erfolgreich
 * - schwankend: in mindestens einem Lauf erfolgreich, in mindestens einem nicht
 * - fehlgeschlagen: in allen Läufen ohne Erfolg
 * - abweichung: läuft und muss scheitern (test.fail, die Vorgabe ist nicht erfüllt)
 * - baustein-fehlt / pruefstand-grenze: läuft nicht (test.fixme mit dem Grund)
 * Erfüllt ein als abweichung markierter Test doch, zählt er als schwankend — so bleibt keine überholte
 * Ausnahme stehen.
 */
function pruefungen() {
	const läufe = [1, 2, 3].map((n) => {
		try {
			return JSON.parse(readFileSync(resolve(root, `results/stichprobe-playwright-${n}.json`), 'utf8'));
		} catch {
			return undefined;
		}
	});
	if (!läufe[0]) return {};
	const out = {};
	for (const report of läufe) {
		if (!report) continue;
		// Struktur des Berichts: je Prüfdatei eine Suite, darunter je Variante eine Suite mit den Tests.
		for (const dateiSuite of report.suites ?? []) {
			const komponente = (dateiSuite.title ?? '').replace('.spec.ts', '');
			for (const varSuite of dateiSuite.suites ?? []) {
				const name = varSuite.title ?? '';
				if (!name) continue;
				for (const spec of varSuite.specs ?? []) {
					(out[name] ??= {})[`${komponente}:${spec.title}`] ??= { komponente, test: spec.title, runs: [] };
					const eintrag = out[name][`${komponente}:${spec.title}`];
					const fixme = spec.tests?.[0]?.annotations?.find((a) => a.type === 'fixme')?.description ?? '';
					const grund = GRÜNDE.find((g) => fixme.startsWith(`[${g}]`));
					if (grund) {
						eintrag.grund = grund;
						eintrag.note = fixme;
						continue;
					}
					const ergebnis = spec.tests?.[0]?.results?.at(-1);
					eintrag.runs.push({ status: ergebnis?.status, erwartet: ergebnis?.expectedStatus });
				}
			}
		}
	}
	const gezählt = {};
	for (const [name, tests] of Object.entries(out)) {
		const kategorien = { bestanden: 0, schwankend: 0, fehlgeschlagen: 0, abweichung: 0, 'baustein-fehlt': 0, 'pruefstand-grenze': 0 };
		const details = [];
		for (const eintrag of Object.values(tests)) {
			if (eintrag.grund) {
				// Eine Abweichung läuft und muss scheitern (nicht erfüllt); fehlende Bausteine und
				// Prüfstandsgrenzen laufen nicht und zählen nicht als Prüffehler.
				kategorien[eintrag.grund] += 1;
				details.push({ ...eintrag, kategorie: eintrag.grund });
				continue;
			}
			const statusen = eintrag.runs.map((r) => r.status);
			const erfolgreich = statusen.filter((s) => s === 'passed').length;
			const erwartetScheitern = eintrag.runs.every((r) => r.erwartet === 'failed');
			let kategorie;
			if (erwartetScheitern && erfolgreich === 0) kategorie = 'abweichung';
			else if (erfolgreich === eintrag.runs.length) kategorie = 'bestanden';
			else if (erfolgreich > 0) kategorie = 'schwankend';
			else kategorie = 'fehlgeschlagen';
			kategorien[kategorie] += 1;
			details.push({ ...eintrag, kategorie });
		}
		gezählt[name] = { kategorien, details };
	}
	return gezählt;
}

const kb = (n) => `${(n / 1024).toLocaleString('de-DE', { maximumFractionDigits: 0 })} KB`;

const codeErgebnis = await code();
const geladenErgebnis = await geladen();
const prüfErgebnis = pruefungen();

const result = { stand: new Date().toISOString().slice(0, 10), finkTag: FINK_TAG, code: codeErgebnis, geladen: geladenErgebnis, pruefungen: prüfErgebnis };
writeFileSync(resolve(root, 'results/stichprobe.json'), `${JSON.stringify(result, null, '\t')}\n`);

/** Codezelle: Zahl oder Bindestrich, wenn die Variante keinen Baustein hat. */
const zelle = (k, v) => result.code[k.id]?.[v]?.total;
const codeZelle = (k, v) => {
	const n = zelle(k, v);
	if (n !== undefined && n !== null) return String(n);
	if (v === 'fink') return '0';
	return '–';
};

const md = [
	`# Stichprobe: fünf Komponenten auf fünf Basen`,
	'',
	`Stand ${result.stand}, Fink-Quellen am Tag ${FINK_TAG} (npm 0.12.0, KoliBri 5.1.0-rc.2). Erzeugt mit \`pnpm stichprobe:messen\`, nicht von Hand bearbeiten.`,
	'',
	'## Eigener Code je Komponente und Variante',
	'',
	'Zeilen ohne Leerzeilen und Kommentare, erst nach einheitlicher Formatierung (prettier) gezählt — sonst misst die Zeilenzahl, wer wie formatiert hat. Gezählt wird der Baustein (Logik, Gestaltung, eigene Bedienwörter), nicht die Prüfseite: Die Anwendung übergibt Beschriftungen, Daten und Meldungen als Eigenschaften. Fink zählt bei 1:1-Komponenten 0 (Baustein von KoliBri, unter dem Fink-Präfix registriert), bei eigenen Komponenten die Fink-Quellen samt deutscher Texte. Ein Bindestrich: Die Bibliothek hat keinen Baustein dafür, ein Nachbau wäre kein Messwert, sondern eine Neuentwicklung.',
	'',
	`| Komponente | Art | ${Object.values(VARIANTEN).map((v) => v.name).join(' | ')} |`,
	`| --- | --- | ${Object.keys(VARIANTEN).map(() => '---:').join(' | ')} |`,
	...KOMPONENTEN.map((k) => `| ${k.titel} (${k.tag}) | ${k.art} | ${Object.keys(VARIANTEN).map((v) => codeZelle(k, v)).join(' | ')} |`),
	`| ${PAAR.titel} (zusammen) | ${PAAR.art} | ${Object.keys(VARIANTEN).map((v) => (result.code['paar']?.[v] ? String(result.code['paar'][v].total) : '–')).join(' | ')} |`,
	'',
	'## Beim Seitenaufruf geladen (gzip)',
	'',
	'Grundlast ist die leere Seite derselben Variante (Framework, Tokens, Prüfstand). Die Komponentenzeile zeigt die Differenz zur Grundlast ohne Schriften; Schriften stehen extra, denn nur die Fink-Seiten laden die Fink-Schriften. „Alle“ ist die Seite, die alle fünf Komponenten gleichzeitig zeigt — dort teilen sich die Komponenten die Grundlast.',
	'',
	`| Seite | ${Object.values(VARIANTEN).map((v) => v.name).join(' | ')} |`,
	`| --- | ${Object.keys(VARIANTEN).map(() => '---:').join(' | ')} |`,
	(() => {
		const grundlastZeile = Object.keys(VARIANTEN).map((v) => {
			const leer = geladenErgebnis[`stichprobe/leer-${v}`];
			return leer ? `${kb(leer.gzip - leer.schriften)} + ${kb(leer.schriften)} Schriften` : '–';
		});
		return `| Grundlast (leere Seite) | ${grundlastZeile.join(' | ')} |`;
	})(),
	...KOMPONENTEN.map((k) => {
		const z = (v) => {
			const seite = geladenErgebnis[`stichprobe/${k.id}-${v}`];
			const leer = geladenErgebnis[`stichprobe/leer-${v}`];
			if (!seite || !leer) return '–';
			return kb(seite.gzip - seite.schriften - (leer.gzip - leer.schriften));
		};
		return `| ${k.titel} | ${Object.keys(VARIANTEN).map(z).join(' | ')} |`;
	}),
	(() => {
		const z = (v) => {
			const alle = geladenErgebnis[`stichprobe/alle-${v}`];
			const leer = geladenErgebnis[`stichprobe/leer-${v}`];
			if (!alle || !leer) return '–';
			return kb(alle.gzip - alle.schriften - (leer.gzip - leer.schriften));
		};
		return `| Alle fünf | ${Object.keys(VARIANTEN).map(z).join(' | ')} |`;
	})(),
	`| ${PAAR.titel} | ${Object.keys(VARIANTEN).map((v) => (geladenErgebnis[v === 'fink' ? 'kolibri' : v] && geladenErgebnis[`stichprobe/leer-${v}`] ? kb(geladenErgebnis[v === 'fink' ? 'kolibri' : v].gzip - geladenErgebnis[v === 'fink' ? 'kolibri' : v].schriften - (geladenErgebnis[`stichprobe/leer-${v}`].gzip - geladenErgebnis[`stichprobe/leer-${v}`].schriften)) : '–')).join(' | ')} |`,
	'',
	'## Prüfungen (drei Läufe ohne Retries)',
	'',
	'„Bestanden“ heißt: in allen drei Läufen erfolgreich. „Schwankend“ heißt: nicht in jedem Lauf — für die Hochrechnung nicht als erfüllt gezählt. „Abweichung“ heißt: Der Nachbau erfüllt die Vorgabe nicht, die Prüfung läuft und muss scheitern.',
	'',
	`| Variante | bestanden | abweichung | schwankend | fehlgeschlagen | Baustein fehlt | Prüfstandsgrenze |`,
	`| --- | ---: | ---: | ---: | ---: | ---: | ---: |`,
	...Object.keys(VARIANTEN).map((v) => {
		const p = prüfErgebnis[VARIANTEN[v].name]?.kategorien;
		const n = (key) => (p ? String(p[key]) : '–');
		return `| ${VARIANTEN[v].name} | ${n('bestanden')} | ${n('abweichung')} | ${n('schwankend')} | ${n('fehlgeschlagen')} | ${n('baustein-fehlt')} | ${n('pruefstand-grenze')} |`;
	}),
	'',
	'Nicht stabile Prüfungen und Ausnahmen im Einzelnen:',
	'',
	...Object.entries(prüfErgebnis).flatMap(([name, p]) =>
		p.details
			.filter((d) => d.kategorie !== 'bestanden')
			.map((d) => `- ${name}, ${d.komponente}, „${d.test}“: ${d.kategorie}${d.note ? ` — ${d.note}` : d.runs?.length ? ` (${d.runs.map((r) => r.status).join(', ')})` : ''}`),
	),
	'',
	'## Bestand je Art (Grundlage der Hochrechnung)',
	'',
	`| Art | 1:1 von KoliBri | eigene Fink-Komponenten | Summe |`,
	`| --- | ---: | ---: | ---: |`,
	...ART_FOLGE.map((art) => `| ${art} | ${BESTAND[art]['1:1'].length} | ${BESTAND[art].eigen.length} | ${BESTAND[art]['1:1'].length + BESTAND[art].eigen.length} |`),
	'',
].join('\n');
writeFileSync(resolve(root, 'STICHPROBE.md'), md);
console.log(md);

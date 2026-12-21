/**
 * Misst die drei Varianten: eigener Code (Logik und Gestaltung getrennt), beim Seitenaufruf geladene
 * Datenmenge und Testergebnisse. Schreibt results/ergebnis.json und ERGEBNIS.md.
 * Voraussetzung: `pnpm spike:build` und `pnpm spike:test` sind gelaufen.
 *
 * Die Fink-Variante ist die veröffentlichte npm-Fassung (@fink-ui/react und @fink-ui/components 0.1.1, KoliBri
 * 5.0.0-beta.3 eingebündelt). Die gezählten Fink-Quellen liegen im privaten Monorepo; ihr Standort kommt über
 * FINK_SRC, standardmäßig das Nebenverzeichnis component-library.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { chromium } from '@playwright/test';
import { bereit, startPreview } from './server.mjs';
import { count, countLocales, paarDateien } from './zeilen.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const finkSrc = process.env.FINK_SRC ?? resolve(root, '../../../component-library/packages/components/src');

/** Was jede Variante selbst schreiben musste. Bei Fink sind das die Quellen beider Komponenten. */
const VARIANTS = paarDateien({ finkSrc, root });

async function code() {
	const out = {};
	for (const [id, v] of Object.entries(VARIANTS)) {
		const totals = { logic: 0, style: 0, files: [] };
		for (const file of v.files) {
			const c = await count(file);
			totals.logic += c.logic;
			totals.style += c.style;
			totals.files.push({ file: file.replace(finkSrc, 'packages/components/src').replace(`${root}/`, 'experiments/basis-vergleich/'), ...c });
		}
		if (v.locales) {
			const l = countLocales(resolve(finkSrc, 'i18n/locales.ts'), v.locales);
			totals.logic += l;
			totals.files.push({ file: 'packages/components/src/i18n/locales.ts (deutsche Texte)', logic: l, style: 0 });
		}
		out[id] = { name: v.name, ...totals, total: totals.logic + totals.style };
	}
	return out;
}

const PORTS = { dist: 4318 };

/** Lädt eine Seite und summiert Skripte, Stylesheets und Schriften. */
async function measurePage(browser, url) {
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
	await page.waitForTimeout(1500);
	await page.close();
	const sum = (filter) => bodies.filter(filter).reduce((n, b) => n + b.body.length, 0);
	const gz = (filter) => bodies.filter(filter).reduce((n, b) => n + gzipSync(b.body).length, 0);
	return {
		requests: bodies.length,
		scriptBytes: sum((b) => b.type === 'script'),
		scriptGzip: gz((b) => b.type === 'script'),
		styleAndFontBytes: sum((b) => b.type !== 'script'),
		totalGzip: gz(() => true),
	};
}

async function loaded() {
	const servers = Object.entries(PORTS).map(([dist, port]) => startPreview(port, dist));
	await bereit(Object.values(PORTS));
	const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
	const out = {};
	try {
		for (const [id, v] of Object.entries(VARIANTS)) {
			const port = PORTS[v.dist ?? 'dist'];
			out[id] = await measurePage(browser, `http://localhost:${port}/${v.page ?? id}.html`);
			if ((v.page ?? id) === 'kolibri') out[id].noBadge = await measurePage(browser, `http://localhost:${port}/kolibri-no-badge.html`);
		}
	} finally {
		await browser.close();
		servers.forEach((s) => s.kill());
	}
	return out;
}

function tests() {
	const file = resolve(root, 'results/playwright.json');
	if (!existsSync(file)) return {};
	const report = JSON.parse(readFileSync(file, 'utf8'));
	const out = {};
	const walk = (suite, variant) => {
		const v = suite.title && !suite.title.endsWith('.ts') ? suite.title : variant;
		for (const s of suite.suites ?? []) walk(s, v);
		for (const spec of suite.specs ?? []) {
			for (const t of spec.tests) {
				const status = t.results.at(-1)?.status ?? 'skipped';
				const note = t.annotations?.find((a) => a.type === 'fixme')?.description;
				(out[v] ??= []).push({ test: spec.title, status: status === 'skipped' ? 'nicht simulierbar' : status === 'passed' ? 'bestanden' : 'fehlgeschlagen', note });
			}
		}
	};
	for (const s of report.suites) walk(s, '');
	return out;
}

const kb = (n) => `${(n / 1024).toLocaleString('de-DE', { maximumFractionDigits: 0 })} KB`;

const result = { stand: new Date().toISOString().slice(0, 10), code: await code(), loaded: await loaded(), tests: tests() };
mkdirSync(resolve(root, 'results'), { recursive: true });
writeFileSync(resolve(root, 'results/ergebnis.json'), `${JSON.stringify(result, null, '\t')}\n`);

const ids = Object.keys(VARIANTS);
const names = ids.map((id) => VARIANTS[id].name);
const kolibriIds = ids.filter((id) => result.loaded[id].noBadge);
const testNames = result.tests[names[0]]?.map((t) => t.test) ?? [];
const md = [
	'# Ergebnis des Basisvergleichs',
	'',
	`Stand ${result.stand}. Erzeugt mit \`pnpm spike\`, nicht von Hand bearbeiten.`,
	'Alle Ergebnisblöcke grafisch: [results/dashboard.html](results/dashboard.html).',
	'',
	'## Eigener Code je Variante',
	'',
	'Zeilen ohne Leerzeilen und Kommentare. Bei Fink sind es die Quellen beider Komponenten samt `fink-chip`, Hilfsfunktionen und deutschen Texten.',
	'',
	`| | ${names.join(' | ')} |`,
	`| --- | ${names.map(() => '---:').join(' | ')} |`,
	`| Logik und Texte | ${ids.map((id) => result.code[id].logic).join(' | ')} |`,
	`| Gestaltung (CSS) | ${ids.map((id) => result.code[id].style).join(' | ')} |`,
	`| **Summe** | ${ids.map((id) => `**${result.code[id].total}**`).join(' | ')} |`,
	'',
	'## Beim Seitenaufruf geladen',
	'',
	'Skripte, Stylesheets und Schriften der Prüfseite mit beiden Komponenten.',
	'',
	`| | ${names.join(' | ')} |`,
	`| --- | ${names.map(() => '---:').join(' | ')} |`,
	`| Anfragen | ${ids.map((id) => result.loaded[id].requests).join(' | ')} |`,
	`| Skripte, unkomprimiert | ${ids.map((id) => kb(result.loaded[id].scriptBytes)).join(' | ')} |`,
	`| Skripte, gzip | ${ids.map((id) => kb(result.loaded[id].scriptGzip)).join(' | ')} |`,
	`| Stylesheets und Schriften | ${ids.map((id) => kb(result.loaded[id].styleAndFontBytes)).join(' | ')} |`,
	`| Gesamt, gzip | ${ids.map((id) => kb(result.loaded[id].totalGzip)).join(' | ')} |`,
	'',
	'## KoliBri auf einer Seite ohne Badge',
	'',
	'Nur `fink-file-upload`, kein `kol-badge`. Zeigt, was eine Seite ohne Badge lädt.',
	'',
	`| | ${kolibriIds.map((id) => VARIANTS[id].name).join(' | ')} |`,
	`| --- | ${kolibriIds.map(() => '---:').join(' | ')} |`,
	`| Anfragen | ${kolibriIds.map((id) => result.loaded[id].noBadge.requests).join(' | ')} |`,
	`| Skripte, gzip | ${kolibriIds.map((id) => kb(result.loaded[id].noBadge.scriptGzip)).join(' | ')} |`,
	`| Gesamt, gzip | ${kolibriIds.map((id) => kb(result.loaded[id].noBadge.totalGzip)).join(' | ')} |`,
	'',
	'## Prüfungen',
	'',
	`| Prüfung | ${names.join(' | ')} |`,
	`| --- | ${names.map(() => '---').join(' | ')} |`,
	...testNames.map((t) => `| ${t} | ${names.map((n) => result.tests[n]?.find((x) => x.test === t)?.status ?? '–').join(' | ')} |`),
	'',
	...Object.entries(result.tests).flatMap(([n, list]) => list.filter((t) => t.note).map((t) => `- ${n}, „${t.test}“: ${t.note}`)),
	'',
].join('\n');
writeFileSync(resolve(root, 'ERGEBNIS.md'), md);
console.log(md);

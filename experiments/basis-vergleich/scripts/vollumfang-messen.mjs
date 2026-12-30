/**
 * Misst den Vollumfang-Vergleich: eigene Codezeilen, beim Seitenaufruf geladene Bytes (gzip, je Seite ein
 * eigener Build, Differenz zur leeren Seite derselben Variante), die Ergebnisse der drei Prüfläufe und die
 * Hochrechnung auf alle Komponenten. Schreibt results/vollumfang.json und VOLLUMFANG.md.
 * Vorher: node scripts/vollumfang-seiten.mjs und drei Läufe mit LAUF=1..3.
 */
import { execFile } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { gzipSync } from 'node:zlib';
import { chromium } from '@playwright/test';
import { ARTEN, ART_FOLGE, BESTAND } from '../stichprobe.manifest.mjs';
import { finkThemeAnteil } from './fink-theme-anteil.mjs';
import { bereit, startPreview } from './server.mjs';
import { countFiles, countLocales, countText } from './zeilen.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = resolve(root, 'src/vollumfang');
const finkRepo = process.env.FINK_REPO ?? resolve(root, '../../../github-private');
const finkSrc = resolve(finkRepo, 'packages/components/src');
const NACHBAU = { 'react-aria': 'React Aria', lion: 'Lion', ark: 'Ark UI', 'base-ui': 'Base UI' };
const NAMEN = { fink: 'Fink', kolibri: 'KoliBri ohne Lazy-Loader', ...NACHBAU };
const KOMPONENTEN = [
	['input-text', 'einfach'],
	['button', 'einfach'],
	['input-checkbox', 'einfach'],
	['combobox', 'eingabe'],
	['tag-input', 'eingabe', 'tagInput'],
	['dialog', 'overlay'],
	['tabs', 'struktur'],
	['pagination', 'struktur'],
	['table-stateful', 'sammlung'],
	['calendar', 'datum', 'calendar'],
	['alert', 'ruhe'],
	['card', 'ruhe'],
];

/** Ein vergessener Override hat hier einmal still eine Beta von KoliBri untergeschoben: installierte gegen verlangte Version prüfen. */
const paket = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
for (const name of ['@public-ui/components', '@public-ui/react', '@public-ui/theme-default', '@fink-ui/components']) {
	const ist = JSON.parse(readFileSync(resolve(root, 'node_modules', name, 'package.json'), 'utf8')).version;
	const soll = paket.dependencies[name];
	if (ist !== soll) throw new Error(`${name}: installiert ist ${ist}, verlangt ${soll}. Overrides in pnpm-workspace.yaml prüfen.`);
}

const de = (n, stellen = 1) => n.toLocaleString('de-DE', { minimumFractionDigits: stellen, maximumFractionDigits: stellen });

/** Eigene Dateien einer Komponente samt Importen; andere Komponentenordner zählen nur bei sich selbst. */
function dateien(k, v) {
	const ordner = resolve(src, k);
	const eigene = new Set();
	const basis = new Set();
	const lies = (datei) => {
		const ziel = datei.startsWith(ordner + '/') || datei.startsWith(resolve(root, 'src/stichprobe')) ? eigene : datei.startsWith(resolve(src, 'basis')) ? basis : null;
		if (!ziel || ziel.has(datei)) return;
		ziel.add(datei);
		if (datei.endsWith('.css')) return;
		for (const [, pfad] of readFileSync(datei, 'utf8').matchAll(/(?:from|import)\s+'(\.{1,2}\/[^']+)'/g)) {
			const ohne = resolve(dirname(datei), pfad);
			const voll = [ohne, `${ohne}.ts`, `${ohne}.tsx`].find((p) => /\.(tsx?|css)$/.test(p) && existsSync(p));
			if (voll && !/seiten|ereignis/.test(voll)) lies(voll);
		}
	};
	lies(resolve(ordner, existsSync(resolve(ordner, `${v}.tsx`)) ? `${v}.tsx` : `${v}.ts`));
	return { eigene: [...eigene], basis: [...basis] };
}

const code = {};
const gemeinsam = {};
for (const [v] of Object.entries(NACHBAU)) {
	const basis = new Set();
	for (const [k] of KOMPONENTEN) {
		const d = dateien(k, v);
		d.basis.forEach((x) => basis.add(x));
		(code[k] ??= {})[v] = (await countFiles(d.eigene)).total;
	}
	gemeinsam[v] = (await countFiles([...basis])).total;
}

/**
 * Zeilen der eigenen Fink-Komponenten samt ihrem CSS im Theme-Paket; übernommene zählen null. theme-host.ts nutzen
 * fast alle Fink-Komponenten: Die Datei steht wie bei den Nachbauten einmal unter den gemeinsamen Hilfen.
 */
const GEMEINSAM_FINK = resolve(finkSrc, 'utils/theme-host.ts');
gemeinsam.fink = (await countFiles([GEMEINSAM_FINK])).total;
const themeCss = await finkThemeAnteil(finkRepo, process.env.FINK_TAG ?? 'HEAD');
for (const [k, , texte] of KOMPONENTEN) {
	if (!texte) {
		code[k].fink = 0;
		continue;
	}
	const tsx = resolve(finkSrc, `components/${k}/${k}.tsx`);
	const utils = [...readFileSync(tsx, 'utf8').matchAll(/from '(\.\.\/\.\.\/utils\/[^']+)'/g)].map(([, p]) => `${resolve(dirname(tsx), p)}.ts`).filter((p) => p !== GEMEINSAM_FINK);
	const zahl = await countFiles([tsx, resolve(finkSrc, `components/${k}/${k}.css`), ...utils]);
	const theme = countText(themeCss[k] ?? '', `${k}.theme.css`);
	code[k].fink = zahl.total + theme.logic + theme.style + countLocales(resolve(finkSrc, 'i18n/locales.ts'), [texte]);
}
/** Stichprobe und Vollumfang zählen denselben Fink-Kalender; hier standen einmal 475 statt 338 Zeilen. */
const kalender = JSON.parse(readFileSync(resolve(root, 'results/stichprobe.json'), 'utf8')).code.calendar.fink.total;
if (code.calendar.fink !== kalender) throw new Error(`Fink-Kalender: ${code.calendar.fink} Zeilen gezählt, in der Stichprobe ${kalender}.`);

const AUSGABE = 'dist-vollumfang-je-seite';
rmSync(resolve(root, AUSGABE), { recursive: true, force: true });
const vorhanden = new Set(readdirSync(resolve(root, 'vollumfang')).map((f) => f.replace(/\.html$/, '')));
const seiten = Object.keys(NAMEN)
	.flatMap((v) => ['leer', 'alle', ...KOMPONENTEN.map(([k]) => k)].map((k) => `${k}-${v}`))
	.filter((s) => vorhanden.has(s));
/** Je Seite ein eigener Build, sechs nebeneinander; Vites Sperre gegen doppelte Builds ist dafür aus. */
const offen = [...seiten];
const baue = async () => {
	for (let seite = offen.shift(); seite; seite = offen.shift()) {
		await promisify(execFile)('node', ['node_modules/vite/bin/vite.js', 'build', '--config', 'vite.vollumfang.config.ts', '--bypass-lock', '--logLevel', 'error'], {
			cwd: root,
			env: { ...process.env, EINSTIEG: seite, AUSGABE },
		});
	}
};
await Promise.all(Array.from({ length: 6 }, baue));

const PORT = 4393;
const server = startPreview(PORT, AUSGABE);
await bereit([PORT]);
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const gz = {};
try {
	for (const seite of seiten) {
		const page = await browser.newPage();
		const antworten = [];
		page.on('response', (r) => ['script', 'stylesheet'].includes(r.request().resourceType()) && antworten.push(r.body()));
		await page.goto(`http://localhost:${PORT}/vollumfang/${seite}.html`, { waitUntil: 'networkidle' });
		await page.waitForTimeout(1200);
		gz[seite] = (await Promise.all(antworten)).reduce((n, b) => n + gzipSync(b).length, 0);
		await page.close();
	}
} finally {
	await browser.close();
	server.kill();
}

/** Prüfergebnis je Komponente und Variante: Prüfung bestanden, wenn sie in allen drei Läufen bestanden ist. */
const pruefungen = {};
const ergaenze = (datei, suite, variante) => {
	for (const spec of suite.specs ?? []) ((pruefungen[datei] ??= {})[variante] ??= {})[spec.title] = [...(pruefungen[datei][variante][spec.title] ?? []), spec.tests[0].status === 'expected' && spec.tests[0].expectedStatus === 'passed'];
	for (const s of suite.suites ?? []) ergaenze(datei, s, variante ?? s.title);
};
for (const n of [1, 2, 3]) {
	const lauf = JSON.parse(readFileSync(resolve(root, `results/vollumfang-playwright-${n}.json`), 'utf8'));
	for (const datei of lauf.suites) ergaenze(datei.title.replace(/^.*\/|\.spec\.ts$/g, ''), datei);
}
const PRUEFNAMEN = { ...NAMEN, kolibri: 'KoliBri' };
const pruefwert = (k, v) => {
	const liste = Object.values(pruefungen[k]?.[PRUEFNAMEN[v]] ?? {});
	if (!liste.length) return null;
	return { alle: liste.length, immer: liste.filter((l) => l.every(Boolean)).length, wechselnd: liste.filter((l) => l.some(Boolean) && !l.every(Boolean)).length };
};

const kb = (k, v) => (gz[`${k}-${v}`] === undefined ? null : (gz[`${k}-${v}`] - gz[`leer-${v}`]) / 1024);
const tabelle = (kopf, zeilen) => `| ${kopf.join(' | ')} |\n| ${kopf.map((_, i) => (i ? '---:' : '---')).join(' | ')} |\n${zeilen.map((z) => `| ${z.join(' | ')} |`).join('\n')}`;
const spaltenBasen = Object.keys(NACHBAU);

const tZeilen = tabelle(
	['Komponente', 'Art', 'Fink', ...Object.values(NACHBAU)],
	KOMPONENTEN.map(([k, art]) => [k, art, code[k].fink, ...spaltenBasen.map((v) => code[k][v])]).concat([
		[`**Summe (${KOMPONENTEN.length})**`, '', ...['fink', ...spaltenBasen].map((v) => KOMPONENTEN.reduce((n, [k]) => n + code[k][v], 0))],
		['gemeinsame Hilfen (einmalig)', '', gemeinsam.fink, ...spaltenBasen.map((v) => gemeinsam[v])],
	]),
);
const tKb = tabelle(
	['Komponente', ...Object.values(NAMEN)],
	[...KOMPONENTEN.map(([k]) => k), 'alle'].map((k) => [k === 'alle' ? '**alle auf einer Seite**' : k, ...Object.keys(NAMEN).map((v) => (kb(k, v) === null ? '–' : de(kb(k, v))))]).concat([['Grundlast (leere Seite)', ...Object.keys(NAMEN).map((v) => de(gz[`leer-${v}`] / 1024))]]),
);
const tPruef = tabelle(
	['Komponente', ...Object.values(PRUEFNAMEN)],
	KOMPONENTEN.map(([k]) => [
		k,
		...Object.keys(PRUEFNAMEN).map((v) => {
			const p = pruefwert(k, v);
			return p ? `${p.immer}/${p.alle}${p.wechselnd ? ` (${p.wechselnd} wechselnd)` : ''}` : '–';
		}),
	]),
);

/** Alle Prüfungen, die KoliBri oder Fink nicht in jedem Lauf bestehen, mit dem Ergebnis je Lauf. */
const tFehler = tabelle(
	['Komponente', 'Prüfung', 'KoliBri', 'Fink'],
	KOMPONENTEN.flatMap(([k]) => {
		const lauf = (v, titel) => pruefungen[k]?.[PRUEFNAMEN[v]]?.[titel];
		const text = (l) => (l ? `${l.filter(Boolean).length} von ${l.length}` : '–');
		return Object.keys(pruefungen[k]?.Fink ?? {})
			.filter((t) => ['kolibri', 'fink'].some((v) => lauf(v, t)?.includes(false)))
			.map((t) => [k, t, text(lauf('kolibri', t)), text(lauf('fink', t))]);
	}),
);

/** Hochrechnung: Mittelwert der Messwerte einer Art mal Zahl der Komponenten dieser Art. */
const anzahl = (art) => BESTAND[art]['1:1'].length + BESTAND[art].eigen.length;
const messwerte = (art, v) => KOMPONENTEN.filter(([, a]) => a === art).map(([k]) => code[k][v]);
const mittel = (w) => w.reduce((a, b) => a + b, 0) / w.length;
const hoch = Object.fromEntries(
	spaltenBasen.map((v) => [
		v,
		ART_FOLGE.reduce(
			(s, art) => {
				const w = messwerte(art, v);
				return { min: s.min + Math.min(...w) * anzahl(art), mittel: s.mittel + mittel(w) * anzahl(art), max: s.max + Math.max(...w) * anzahl(art) };
			},
			{ min: gemeinsam[v], mittel: gemeinsam[v], max: gemeinsam[v] },
		),
	]),
);
const gesamt = ART_FOLGE.reduce((n, art) => n + anzahl(art), 0);
const tausend = (n) => Math.round(n / 100) * 100;
const tArt = tabelle(
	['Art (Anzahl)', 'Messwerte', ...Object.values(NACHBAU)],
	ART_FOLGE.map((art) => {
		const n = messwerte(art, 'lion').length;
		return [
			`${ARTEN[art].name} (${anzahl(art)})`,
			n === 1 ? '1 (schwach)' : n,
			...spaltenBasen.map((v) => {
				const w = messwerte(art, v);
				return n === 1 ? de(w[0], 0) : `${de(mittel(w), 0)} (${Math.min(...w)}–${Math.max(...w)})`;
			}),
		];
	}),
);
const zuwachs = (v) => (kb('alle', v) - kb('input-text', v)) / (KOMPONENTEN.length - 1);
const tHoch = tabelle(
	['Basis', `Eigene Zeilen für ${gesamt} (Mittel)`, 'Spanne', 'KB je weiterem Baustein', `KB bei ${gesamt} Bausteinen (Schätzung)`],
	spaltenBasen.map((v) => [NACHBAU[v], de(tausend(hoch[v].mittel), 0), `${de(tausend(hoch[v].min), 0)}–${de(tausend(hoch[v].max), 0)}`, de(zuwachs(v)), de(kb('input-text', v) + zuwachs(v) * (gesamt - 1), 0)]),
);
const finkZuwachs = zuwachs('fink');
/** Wie viel die Schätzung sinkt, wenn input-text nur einmal statt anteilig für alle einfachen Elemente zählt. */
const ueberschaetzung = (v) => {
	const uebrige = messwerte('einfach', v).filter((w) => w !== code['input-text'][v]);
	return Math.round((mittel(messwerte('einfach', v)) - mittel(uebrige)) * anzahl('einfach') - (code['input-text'][v] - mittel(uebrige)));
};
const ueber = spaltenBasen.map(ueberschaetzung);
const sammlung = spaltenBasen.map((v) => Math.round((mittel(messwerte('sammlung', v)) * anzahl('sammlung') * 100) / hoch[v].mittel));

const stand = new Date().toISOString().slice(0, 10);
writeFileSync(resolve(root, 'results/vollumfang.json'), `${JSON.stringify({ stand, code, gemeinsam, gzip: gz, pruefungen, hochrechnung: hoch, ueberschaetzung: Object.fromEntries(spaltenBasen.map((v, i) => [v, ueber[i]])), sammlungProzent: Object.fromEntries(spaltenBasen.map((v, i) => [v, sammlung[i]])) }, null, '\t')}\n`);
const texte = readFileSync(resolve(root, 'scripts/vollumfang-befunde.md'), 'utf8');
writeFileSync(
	resolve(root, 'VOLLUMFANG.md'),
	`# Vergleich mit vollem Funktionsumfang

Stand ${stand}. KoliBri ${paket.dependencies['@public-ui/components']}, Fink ${paket.dependencies['@fink-ui/components']}. Zwölf Komponenten auf vier Basen nachgebaut. Erzeugt mit \`node scripts/vollumfang-messen.mjs\` nach drei Prüfläufen.

## Hochrechnung auf ${gesamt} Komponenten

${tHoch}

Fink: 0 eigene Zeilen für die übernommenen KoliBri-Komponenten, die eigenen Fink-Komponenten sind schon vorhanden. KB je weiterem Baustein: ${de(finkZuwachs)}; bei ${gesamt} Bausteinen ${de(kb('input-text', 'fink') + finkZuwachs * (gesamt - 1), 0)} KB (Schätzung).

Zeilen: Mittelwert je Art mal Anzahl, Spanne aus kleinstem und größtem Messwert. KB: linear aus dem Zuwachs zwischen „nur input-text“ und „alle zwölf auf einer Seite“; das überschätzt eher, weil geteilter Code mit jeder Komponente weniger hinzukommt. Arten mit einem Messwert sind schwach belegt.

Zwei Schwächen der Zeilenschätzung: input-text enthält die gemeinsame Formularlogik und geht in den Mittelwert für 18 Komponenten ein; zählt es nur einmal, sinkt die Summe um ${de(Math.min(...ueber), 0)} bis ${de(Math.max(...ueber), 0)} Zeilen. Die Tabelle ist der einzige Messwert für ${anzahl('sammlung')} Datensammlungen und macht je Basis ${Math.min(...sammlung)} bis ${Math.max(...sammlung)} % der Summe aus.

Die KB je weiterem Baustein hängen vom Startbaustein ab. Ob React Aria oder Fink je Baustein stärker wächst, lässt sich daraus nicht ableiten.

## Je Art (Zeilen je Komponente: Mittel und Spanne)

${tArt}

## Eigene Codezeilen

${tZeilen}

Ohne Leer- und Kommentarzeilen, einheitlich formatiert. Wiederverwendete Bausteine (etwa Dialog und Blätterung in der Tabelle) zählen nur bei ihrer eigenen Komponente.

## Beim Seitenaufruf geladen: Zuwachs gegenüber der leeren Seite (KB, gzip)

${tKb}

## Prüfungen: in allen drei Läufen bestanden

${tPruef}

### Nicht bestanden bei KoliBri und Fink (bestandene Läufe)

${tFehler}

${texte}`,
);
console.log(readFileSync(resolve(root, 'VOLLUMFANG.md'), 'utf8').split('## Abweichungen')[0]);

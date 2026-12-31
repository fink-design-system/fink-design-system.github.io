/**
 * Hochrechnung der Stichprobe auf die Gesamtbibliothek: je Art der Aufwand der Stichprobe multipliziert
 * mit der Zahl der Komponenten der Art. Wo eine Variante für eine Art keinen Messwert hat (fehlender
 * Baustein, frühere Prüfseite nur auf drei Basen), steht die Art als offener Posten — die Summe ist dann
 * „mindestens“. Fink wird als Gegenprobe direkt am Messstand-Tag gezählt; die gemeinsamen Helfer und die
 * deutschen Texte werden nach tatsächlichen Importen verteilt, nicht pauschal.
 *
 * Schreibt results/hochrechnung.json und den Abschnitt in STICHPROBE.md. Vorher `pnpm stichprobe:messen`.
 */
import { finkThemeAnteil } from './fink-theme-anteil.mjs';
import { execFile } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { countFiles, countLocalesBlockText, countLocalesText, countText } from './zeilen.mjs';
import { ART_FOLGE, ARTEN, BESTAND, KOMPONENTEN, PAAR, VARIANTEN } from '../stichprobe.manifest.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const finkRepo = process.env.FINK_REPO ?? resolve(root, '../../../component-library');
const FINK_TAG = process.env.FINK_TAG ?? 'v0.12.0';
const gitShow = promisify(execFile);
const messung = JSON.parse(readFileSync(resolve(root, 'results/stichprobe.json'), 'utf8'));

const gitCache = {};
async function finkText(pfad) {
	gitCache[pfad] ??= (await gitShow('git', ['show', `${FINK_TAG}:packages/components/src/${pfad}`], { cwd: finkRepo, maxBuffer: 1024 * 1024 * 10 })).stdout;
	return gitCache[pfad];
}

/**
 * Messwerte der Stichprobe je Art und Variante: die Einzelwerte der Komponenten (für Bandbreite und
 * Mittelwert). Die Art „eingabe“ nutzt den gemeinsamen Messwert der früheren Prüfseite (halbiert, zwei
 * Komponenten); für Ark UI und Base UI gibt es ihn nicht.
 */
function stichprobeJeArt() {
	const out = {};
	for (const art of ART_FOLGE) out[art] = {};
	const add = (art, v, wert) => {
		if (wert === undefined || wert === null) return;
		(out[art][v] ??= []).push(wert);
	};
	for (const k of KOMPONENTEN) {
		for (const v of Object.keys(VARIANTEN)) {
			if (v === 'fink') {
				add(k.art, v, k.herkunft === '1:1' ? 0 : messung.code[k.id]?.fink?.total);
			} else {
				add(k.art, v, messung.code[k.id]?.[v]?.total);
			}
		}
	}
	for (const v of Object.keys(VARIANTEN)) {
		const wert = messung.code['paar']?.[v]?.total;
		add(PAAR.art, v, wert === undefined || wert === null ? undefined : Math.round(wert / 2));
	}
	return out;
}

/**
 * Gegenprobe: der echte eigene Fink-Bestand am Tag, je Art gezählt. Die gemeinsamen Helfer (utils/) und
 * die deutschen Texte (i18n/locales.ts) werden nach tatsächlichen Importen auf die Komponenten verteilt:
 * Ein Helfer zählt auf die Komponenten, die ihn importieren; der Textblock auf die Komponenten, die
 * Übersetzungen nutzen.
 */
async function finkEcht() {
	const localesText = await finkText('i18n/locales.ts');
	const de = localesText.slice(localesText.indexOf('export const de'), localesText.indexOf('export const en'));
	const texteGesamt = countLocalesBlockText(de);
	const HELFER = ['utils/filled-slots.ts', 'utils/highlight.ts', 'utils/resolve-color.ts', 'utils/shared.ts', 'utils/theme-host.ts', 'utils/tone.ts', 'utils/viewport-inset.ts'];
	// Theme-Anteil der Komponenten (seit 0.9 im Theme-Paket, siehe fink-theme-anteil.mjs).
	const themeCss = await finkThemeAnteil(finkRepo, FINK_TAG);
	const helferZeilen = {};
	for (const h of HELFER) {
		const c = countText(await finkText(h), h);
		helferZeilen[h] = c.logic + c.style;
	}

	const komponenten = [];
	for (const art of ART_FOLGE) {
		for (const name of BESTAND[art].eigen) {
			const text = await finkText(`components/${name}/${name}.tsx`);
			const quelle = countText(text, `${name}.tsx`);
			const stil = countText(await finkText(`components/${name}/${name}.css`), `${name}.css`);
			const theme = themeCss[name] ? countText(themeCss[name], `${name}.theme.css`) : { logic: 0, style: 0 };
			const imports = HELFER.filter((h) => text.includes(`utils/${h.split('/')[1].replace('.ts', '')}`));
			const nutztTexte = /finkI18n|i18n\/index|i18n\/locales|msgLit|t\(/.test(text);
			komponenten.push({ art, name, zeilen: quelle.logic + quelle.style + stil.logic + stil.style + theme.logic + theme.style, hilfen: imports, nutztTexte });
		}
	}

	// Helferzeilen je Komponente: der Helfer wird durch die Zahl seiner Importeure geteilt.
	const hilfenJeKomponente = {};
	for (const h of HELFER) {
		const importeure = komponenten.filter((k) => k.hilfen.includes(h));
		if (!importeure.length) continue;
		const anteil = Math.round(helferZeilen[h] / importeure.length);
		for (const k of importeure) hilfenJeKomponente[k.name] = (hilfenJeKomponente[k.name] ?? 0) + anteil;
	}
	// Textzeilen je Komponente: der deutsche Block wird durch die Zahl der Nutzenden geteilt.
	const texteNutzende = komponenten.filter((k) => k.nutztTexte);
	const texteAnteil = Math.round(texteGesamt / texteNutzende.length);

	const out = { hilfenGesamt: Object.values(helferZeilen).reduce((a, b) => a + b, 0), texteGesamt };
	for (const art of ART_FOLGE) {
		const liste = komponenten.filter((k) => k.art === art);
		const basis = liste.reduce((n, k) => n + k.zeilen, 0);
		const hilfen = liste.reduce((n, k) => n + (hilfenJeKomponente[k.name] ?? 0), 0);
		const texte = liste.filter((k) => k.nutztTexte).length * texteAnteil;
		out[art] = { eigen: basis, hilfen, texte, total: basis + hilfen + texte, n: liste.length };
	}
	return out;
}

/** Zeigt eine Zahl oder, bei offenen Posten, „mindestens X (offen: …)“. */
const mindestens = (summe, offen) => (offen.length ? `≥ ${summe.toLocaleString('de-DE')}` : summe.toLocaleString('de-DE'));

const mittel = stichprobeJeArt();
const echt = await finkEcht();

const reihen = [];
const offeneJeVariante = Object.fromEntries(Object.keys(VARIANTEN).map((v) => [v, []]));
const summeJeVariante = Object.fromEntries(Object.keys(VARIANTEN).map((v) => [v, 0]));
let finkSumme = 0;

for (const art of ART_FOLGE) {
	const n = BESTAND[art]['1:1'].length + BESTAND[art].eigen.length;
	const zeile = { art, name: ARTEN[art].name, n, fink: echt[art].total, varianten: {} };
	finkSumme += echt[art].total;
	for (const v of Object.keys(VARIANTEN)) {
		if (v === 'fink') continue;
		const werte = mittel[art][v];
		if (!werte?.length) {
			zeile.varianten[v] = null;
			offeneJeVariante[v].push(`${ARTEN[art].name} (${n})`);
			continue;
		}
		const mittelwert = Math.round(werte.reduce((a, b) => a + b, 0) / werte.length);
		const schätzung = mittelwert * n;
		zeile.varianten[v] = { mittelwert, werte: [...werte].sort((a, b) => a - b), schätzung };
		summeJeVariante[v] += schätzung;
	}
	reihen.push(zeile);
}

// Art „ruhe“: Es gibt keinen Anzeige-Messwert (Headless-Basen liefern dafür nichts). Die Spalten bleiben
// deshalb offen — weder die 15 von KoliBri übernommenen Anzeige-Bausteine (die eine Headless-Basis selbst
// bauen müsste) noch die 22 eigenen erscheinen als gesicherte Zahl. Fink zeigt sie als Gegenprobe echt.

const result = {
	stand: new Date().toISOString().slice(0, 10),
	finkTag: FINK_TAG,
	arten: reihen,
	summen: { ...summeJeVariante, fink: finkSumme },
	offen: offeneJeVariante,
};
writeFileSync(resolve(root, 'results/hochrechnung.json'), `${JSON.stringify(result, null, '\t')}\n`);

const md = [
	'## Hochrechnung auf die Gesamtbibliothek (97 Komponenten)',
	'',
	`Je Art der Mittelwert der Stichprobe mal die Zahl der Komponenten der Art; gerundet wird erst am Schluss. Die Bandbreite der Stichprobe steht in der Tabelle „Eigener Code“: Eine Art mit einer Komponente hat keine Bandbreite, die Schätzung erbt sie. „≥“ heißt: Es gibt offene Posten — Arten, für die diese Basis keinen Messwert hat (fehlender Baustein, nicht gestichprobte Anzeige-Bausteine). Sie sind unten je Spalte benannt. Fink steht als Gegenprobe: die Spalte zählt die Quellen des privaten Monorepos am Tag ${FINK_TAG}; gemeinsame Helfer und deutsche Texte sind nach tatsächlichen Importen verteilt. Die Art „Zusammengesetzte Eingaben“ rechnet mit dem gemeinsamen Messwert von Tag-Eingabe und Datei-Upload (nur React Aria und Lion).`,
	'',
	`| Art | Komponenten | Fink echt | React Aria | Lion | Ark UI | Base UI |`,
	`| --- | ---: | ---: | ---: | ---: | ---: | ---: |`,
	...reihen.map((r) => {
		const zelle = (v) => {
			if (v === 'fink') return r.fink.toLocaleString('de-DE');
			const w = r.varianten[v];
			return w ? w.schätzung.toLocaleString('de-DE') : 'offen';
		};
		return `| ${r.name} | ${r.n} | ${zelle('fink')} | ${zelle('react-aria')} | ${zelle('lion')} | ${zelle('ark')} | ${zelle('base-ui')} |`;
	}),
	`| **Summe (mindestens)** | **97** | **${finkSumme.toLocaleString('de-DE')}** | ${mindestens(result.summen['react-aria'], result.offen['react-aria'])} | ${mindestens(result.summen.lion, result.offen.lion)} | ${mindestens(result.summen.ark, result.offen.ark)} | ${mindestens(result.summen['base-ui'], result.offen['base-ui'])} |`,
	'',
	...Object.keys(VARIANTEN)
		.filter((v) => v !== 'fink' && result.offen[v].length)
		.map((v) => `Offen bei ${VARIANTEN[v].name}: ${result.offen[v].join('; ')}.`),
	'',
].join('\n');

// Abschnitt in STICHPROBE.md ersetzen (oder anhängen)
const pfad = resolve(root, 'STICHPROBE.md');
const vorher = readFileSync(pfad, 'utf8');
const start = vorher.indexOf('## Hochrechnung auf die Gesamtbibliothek');
const nächster = vorher.indexOf('## ', start + 10);
const ohne = start >= 0 ? vorher.slice(0, start) + (nächster > start ? vorher.slice(nächster) : '') : vorher + '\n';
writeFileSync(pfad, ohne + md);
console.log(md);

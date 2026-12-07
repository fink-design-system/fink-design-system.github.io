/**
 * Überträgt die Messwerte in die Website (Reportseite /reuse/headless): erzeugt
 * website/src/site/headless-ergebnis.ts aus results/stichprobe.json und results/hochrechnung.json.
 * Die Reportseite importiert dieses Modul und zeigt die Zahlen an — keine Handkopie mehr.
 *
 * Vorher `pnpm stichprobe:messen` und `pnpm stichprobe:hochrechnung` ausführen.
 * Zielordner: WEBSITE_SRC (Vorgabe: website/src/site in diesem Repository).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BESTAND, ART_FOLGE, ARTEN } from '../stichprobe.manifest.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const ziel = process.env.WEBSITE_SRC ?? resolve(root, '../../website/src/site');

const messung = JSON.parse(readFileSync(resolve(root, 'results/stichprobe.json'), 'utf8'));
const hoch = JSON.parse(readFileSync(resolve(root, 'results/hochrechnung.json'), 'utf8'));
const lies = (datei) => JSON.parse(readFileSync(resolve(root, 'results', datei), 'utf8'));
const modelle = lies('modelle.json');
const kolibriPurRoh = lies('kolibri-pur.json');
const adapter = lies('adapter-probe.json');
const overrides = lies('overrides.json');
const sterne = lies('sterne.json');

const VERSIONEN = {
	fink: `Fink 0.1.8 (KoliBri 5.0.0-beta.6)`,
	'react-aria': 'React Aria 1.23.0',
	lion: 'Lion 0.28.0',
	ark: 'Ark UI 5.40.1',
	'base-ui': 'Base UI 1.9.0',
};

const kb = (n) => Math.round(n / 1024);

/** Code-Zeilen je Komponente und Variante (null = kein Messwert). */
const code = {};
for (const [id, varianten] of Object.entries(messung.code)) {
	code[id] = {};
	for (const [v, totals] of Object.entries(varianten)) {
		code[id][v] = totals?.total ?? null;
	}
}

/** Geladene Bytes: Grundlast, Differenz ohne Schriften, Schriften. */
const geladen = {};
for (const [pfad, seite] of Object.entries(messung.geladen)) {
	geladen[pfad] = {
		gesamt: kb(seite.gzip),
		ohneSchriften: kb(seite.gzip - seite.schriften),
		schriften: kb(seite.schriften),
	};
}

const pruefungen = Object.fromEntries(Object.entries(messung.pruefungen).map(([name, p]) => [name, p.kategorien]));

const arten = ART_FOLGE.map((art) => {
	const zeile = hoch.arten.find((r) => r.art === art);
	return {
		art,
		name: ARTEN[art].name,
		n: zeile.n,
		adoptiert: BESTAND[art]['1:1'].length,
		eigen: BESTAND[art].eigen.length,
		fink: zeile.fink,
		'react-aria': zeile.varianten['react-aria']?.schätzung ?? null,
		lion: zeile.varianten.lion?.schätzung ?? null,
		ark: zeile.varianten.ark?.schätzung ?? null,
		'base-ui': zeile.varianten['base-ui']?.schätzung ?? null,
	};
});

/** KoliBri pur mit genau einem Theme (eigener Build ohne Fink): React-Adapter und reine Web Components. */
const kolibriPur = { react: {}, wc: {} };
for (const [pfad, w] of Object.entries(kolibriPurRoh)) {
	const [ordner, seite] = pfad.split('/');
	kolibriPur[ordner === 'ein-theme' ? 'react' : 'wc'][seite] = w.ohneSchriften;
}

const ergebnis = {
	stand: messung.stand,
	finkTag: messung.finkTag,
	versionen: VERSIONEN,
	code,
	geladen,
	pruefungen,
	hochrechnung: {
		arten,
		summen: hoch.summen,
		offen: hoch.offen,
	},
	modelle: { kolibri: modelle.kolibri, finkOverrides: modelle.finkOverrides, kolibriMitOverrides: modelle.kolibriMitOverrides, anzeigeAdoptiertA: modelle.anzeigeAdoptiertA, A: modelle.A, B: modelle.B, C: modelle.C },
	overrides: { zeilen: overrides.zeilen, eintraege: overrides.eintraege },
	kolibriPur,
	adapterProbe: adapter.proben,
	sterne: sterne.sterne,
};

const ts = `/**
 * Messwerte des Headless-Vergleichs, erzeugt aus dem Experiment experiments/basis-vergleich
 * (scripts/stichprobe-website.mjs, Quellen: results/stichprobe.json, hochrechnung.json, modelle.json, kolibri-pur.json,
 * adapter-probe.json, overrides.json und sterne.json).
 * Stand ${ergebnis.stand}, Fink-Quellen am Tag ${ergebnis.finkTag}. Nicht von Hand bearbeiten.
 */

export interface HeadlessErgebnis {
	stand: string;
	finkTag: string;
	versionen: Record<string, string>;
	code: Record<string, Record<string, number | null>>;
	geladen: Record<string, { gesamt: number; ohneSchriften: number; schriften: number }>;
	pruefungen: Record<string, Record<string, number>>;
	hochrechnung: {
		arten: { art: string; name: string; n: number; adoptiert: number; eigen: number; fink: number; 'react-aria': number | null; lion: number | null; ark: number | null; 'base-ui': number | null }[];
		summen: Record<string, number>;
		offen: Record<string, string[]>;
	};
	modelle: { kolibri: number; finkOverrides: number; kolibriMitOverrides: number; anzeigeAdoptiertA: number; A: Record<string, number>; B: Record<string, number>; C: Record<string, number> };
	overrides: { zeilen: number; eintraege: number };
	kolibriPur: { react: Record<string, number>; wc: Record<string, number> };
	adapterProbe: { import: string; kb: number; klassen: number }[];
	sterne: Record<string, number>;
}

export const headlessErgebnis: HeadlessErgebnis = ${JSON.stringify(ergebnis, null, '\t')} as const;
`;
writeFileSync(resolve(ziel, 'headless-ergebnis.ts'), ts);
console.log(`geschrieben: ${resolve(ziel, 'headless-ergebnis.ts')} (Stand ${ergebnis.stand})`);

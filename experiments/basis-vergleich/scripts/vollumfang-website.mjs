/** Schreibt website/src/site/vollumfang-ergebnis.ts aus results/vollumfang.json (nach vollumfang-messen.mjs). */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ART_FOLGE, BESTAND } from '../stichprobe.manifest.mjs';

const root = resolve(import.meta.dirname, '..');
const d = JSON.parse(readFileSync(resolve(root, 'results/vollumfang.json'), 'utf8'));
const BASEN = ['react-aria', 'lion', 'ark', 'base-ui'];
const NAMEN = { fink: 'Fink', kolibri: 'KoliBri', 'react-aria': 'React Aria', lion: 'Lion', ark: 'Ark UI', 'base-ui': 'Base UI' };
const komponenten = Object.keys(d.code);
const hundert = (n) => Math.round(n / 100) * 100;
const zehntel = (n) => Math.round(n * 10) / 10;
const kb = (seite, v) => (d.gzip[`${seite}-${v}`] - d.gzip[`leer-${v}`]) / 1024;
const anzahl = ART_FOLGE.reduce((n, a) => n + BESTAND[a]['1:1'].length + BESTAND[a].eigen.length, 0);

const kbAlle = (v) => Math.round(kb('input-text', v) + ((kb('alle', v) - kb('input-text', v)) / (komponenten.length - 1)) * (anzahl - 1));
/** Bei wie vielen Startbausteinen die Hochrechnung React Aria leichter sieht als Fink (samt leerer Seite). */
const gesamtAb = (k, v) => (d.gzip[`${k}-${v}`] + ((d.gzip[`alle-${v}`] - d.gzip[`${k}-${v}`]) / (komponenten.length - 1)) * (anzahl - 1)) / 1024;
const ariaLeichter = komponenten.filter((k) => gesamtAb(k, 'react-aria') < gesamtAb(k, 'fink')).length;
const listen = (k, v) => Object.values(d.pruefungen[k]?.[NAMEN[v]] ?? {});
const immer = (liste) => liste.filter((l) => l.every(Boolean)).length;
const summe = (v) => {
	const alle = komponenten.flatMap((k) => listen(k, v));
	return { alle: alle.length, bestanden: immer(alle) };
};

const ergebnis = {
	stand: d.stand,
	komponenten: anzahl,
	hochrechnung: BASEN.map((v) => {
		const h = d.hochrechnung[v];
		return { id: v, mittel: hundert(h.mittel), min: hundert(h.min), max: hundert(h.max), ohneFormular: hundert(h.mittel - d.ueberschaetzung[v]), kb: kbAlle(v), kbGesamt: Math.round(gesamtAb('input-text', v)) };
	}),
	finkKb: kbAlle('fink'),
	finkKbGesamt: Math.round(gesamtAb('input-text', 'fink')),
	ariaLeichter,
	sammlungProzent: Object.values(d.sammlungProzent),
	gemeinsam: ['fink', ...BASEN].map((v) => d.gemeinsam[v]),
	bilanz: { fink: summe('fink'), kolibri: summe('kolibri'), nachbauten: BASEN.map(summe) },
	code: komponenten.map((k) => ({ id: k, werte: ['fink', ...BASEN].map((v) => d.code[k][v]) })),
	seiteKb: ['fink', ...BASEN].map((v) => ({ id: v, leer: zehntel(d.gzip[`leer-${v}`] / 1024), zuwachs: zehntel(kb('alle', v)) })),
	pruefungen: komponenten.map((k) => ({
		id: k,
		// Zu den eigenen Fink-Komponenten gibt es bei KoliBri keinen Baustein.
		werte: ['fink', 'kolibri', ...BASEN].map((v) => (listen(k, v).length ? `${immer(listen(k, v))}/${listen(k, v).length}` : '–')),
	})),
};
const ziel = resolve(root, '../../website/src/site/vollumfang-ergebnis.ts');
writeFileSync(ziel, `/** Erzeugt von experiments/basis-vergleich/scripts/vollumfang-website.mjs, nicht von Hand ändern. */\nexport const vollumfang = ${JSON.stringify(ergebnis, null, '\t')} as const;\n`);
console.log(JSON.stringify(ergebnis.hochrechnung), JSON.stringify(ergebnis.seiteKb));

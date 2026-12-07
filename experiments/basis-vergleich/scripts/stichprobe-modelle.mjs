/**
 * Vervollständigt die Hochrechnung zu einem Gesamtbild in drei Modellen (eigener Code für alle 97 Komponenten,
 * ohne Tests). Liest results/hochrechnung.json und den Bestand aus stichprobe.manifest.mjs, schreibt
 * results/modelle.json. Theme-Overrides von Fink: FINK_OVERRIDES (Zeilen, siehe results/overrides.json).
 *
 * Gemeinsam in allen Modellen: offene Zusammengesetzte Eingaben rechnen mit dem Mittel aus React Aria und Lion,
 * offene Datumswahl wie der Eigenbau auf KoliBri, die eigenen Anzeige-Bausteine wie auf KoliBri gezählt.
 *   A (Bericht):              übernommene Anzeige-Bausteine zum Mittel der eigenen Anzeige-Bausteine.
 *   B (einheitlich):          eigene Fink-Komponenten kosten auf jeder Basis so viel wie auf KoliBri.
 *   C (Headless-freundlich):  übernommene Anzeige-Bausteine kosten so viel wie ein einfaches Element.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BESTAND } from '../stichprobe.manifest.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const hoch = JSON.parse(readFileSync(resolve(root, 'results/hochrechnung.json'), 'utf8'));
const overrides = JSON.parse(readFileSync(resolve(root, 'results/overrides.json'), 'utf8')).zeilen;
const BASEN = ['react-aria', 'lion', 'ark', 'base-ui'];
const B_ARTEN = new Set(['einfach', 'overlay', 'struktur', 'sammlung']);

const art = Object.fromEntries(
	hoch.arten.map((a) => [a.art, { adoptiert: BESTAND[a.art]['1:1'].length, eigen: BESTAND[a.art].eigen.length, fink: a.fink, varianten: a.varianten }]),
);
const mittel = (basis, id) => art[id].varianten[basis]?.mittelwert ?? null;
const eingabeErsatz = Math.round((mittel('react-aria', 'eingabe') * (art.eingabe.adoptiert + art.eingabe.eigen) + mittel('lion', 'eingabe') * (art.eingabe.adoptiert + art.eingabe.eigen)) / 2);
const ruhe = art.ruhe;
const ruheAdoptiertA = Math.round((ruhe.fink * ruhe.adoptiert) / ruhe.eigen);

function modell(basis, m) {
	let summe = 0;
	for (const [id, a] of Object.entries(art)) {
		const n = a.adoptiert + a.eigen;
		const wert = mittel(basis, id);
		if (id === 'ruhe') {
			summe += a.fink + (m === 'C' ? a.adoptiert * mittel(basis, 'einfach') : ruheAdoptiertA);
		} else if (wert === null) {
			summe += id === 'eingabe' ? eingabeErsatz : a.fink;
		} else if (m === 'B' && B_ARTEN.has(id)) {
			summe += wert * a.adoptiert + a.fink;
		} else {
			summe += wert * n;
		}
	}
	return summe;
}

const fink = hoch.summen.fink;
const result = {
	stand: hoch.stand,
	finkTag: hoch.finkTag,
	kolibri: fink,
	finkOverrides: overrides,
	kolibriMitOverrides: fink + overrides,
	anzeigeAdoptiertA: ruheAdoptiertA,
	eingabeErsatz,
	A: Object.fromEntries(BASEN.map((b) => [b, modell(b, 'A')])),
	B: Object.fromEntries(BASEN.map((b) => [b, modell(b, 'B')])),
	C: Object.fromEntries(BASEN.map((b) => [b, modell(b, 'C')])),
};
writeFileSync(resolve(root, 'results/modelle.json'), JSON.stringify(result, null, '\t') + '\n');
console.log(JSON.stringify(result, null, 1));

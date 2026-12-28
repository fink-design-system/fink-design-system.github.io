/** Schreibt website/src/site/vollumfang-ergebnis.ts aus results/vollumfang.json (nach vollumfang-messen.mjs). */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ART_FOLGE, BESTAND } from '../stichprobe.manifest.mjs';

const root = resolve(import.meta.dirname, '..');
const d = JSON.parse(readFileSync(resolve(root, 'results/vollumfang.json'), 'utf8'));
const BASEN = ['react-aria', 'lion', 'ark', 'base-ui'];
const NAMEN = { fink: 'Fink', 'react-aria': 'React Aria', lion: 'Lion', ark: 'Ark UI', 'base-ui': 'Base UI' };
const komponenten = Object.keys(d.code);
const hundert = (n) => Math.round(n / 100) * 100;
const zehntel = (n) => Math.round(n * 10) / 10;
const kb = (seite, v) => (d.gzip[`${seite}-${v}`] - d.gzip[`leer-${v}`]) / 1024;
const anzahl = ART_FOLGE.reduce((n, a) => n + BESTAND[a]['1:1'].length + BESTAND[a].eigen.length, 0);

const ergebnis = {
	stand: d.stand,
	komponenten: anzahl,
	hochrechnung: BASEN.map((v) => {
		const zuwachs = (kb('alle', v) - kb('input-text', v)) / (komponenten.length - 1);
		const h = d.hochrechnung[v];
		return { id: v, mittel: hundert(h.mittel), min: hundert(h.min), max: hundert(h.max), kb: Math.round(kb('input-text', v) + zuwachs * (anzahl - 1)) };
	}),
	code: komponenten.map((k) => ({ id: k, werte: ['fink', ...BASEN].map((v) => d.code[k][v]) })),
	seiteKb: ['fink', ...BASEN].map((v) => ({ id: v, leer: zehntel(d.gzip[`leer-${v}`] / 1024), zuwachs: zehntel(kb('alle', v)) })),
	pruefungen: komponenten.map((k) => ({
		id: k,
		werte: ['fink', ...BASEN].map((v) => {
			const liste = Object.values(d.pruefungen[k]?.[NAMEN[v]] ?? {});
			return `${liste.filter((l) => l.every(Boolean)).length}/${liste.length}`;
		}),
	})),
};
const ziel = resolve(root, '../../website/src/site/vollumfang-ergebnis.ts');
writeFileSync(ziel, `/** Erzeugt von experiments/basis-vergleich/scripts/vollumfang-website.mjs, nicht von Hand ändern. */\nexport const vollumfang = ${JSON.stringify(ergebnis, null, '\t')} as const;\n`);
console.log(JSON.stringify(ergebnis.hochrechnung), JSON.stringify(ergebnis.seiteKb));

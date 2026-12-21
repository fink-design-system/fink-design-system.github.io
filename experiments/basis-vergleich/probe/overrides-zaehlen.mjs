/**
 * Zählt die Theme-Overrides von Fink (Export `overrides` aus dem info-Chunk, seit 0.9 in @fink-ui/theme-default/dist,
 * vorher @fink-ui/components/dist/esm): je Eintrag mit Prettier (CSS) formatiert, ohne Leer- und Kommentarzeilen.
 * Gezählt werden nur die Overrides der KoliBri-Komponenten; die Schlüssel FINK-* sind seit 0.9 die Gestaltung der eigenen
 * Komponenten und zählen dort (scripts/fink-theme-anteil.mjs). Aufruf: node probe/overrides-zaehlen.mjs <dist> <prettier/index.mjs>.
 * Weicht in der Kommentarbehandlung um eine Zeile vom Erstwert in results/overrides.json ab (0.1.8: 177 statt 178);
 * genutzt für die Differenz zwischen zwei Fink-Ständen.
 */
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const [esmDir, prettierPath] = process.argv.slice(2);
const prettier = await import(pathToFileURL(prettierPath).href);
const info = readdirSync(esmDir).find((f) => /^info-.*\.m?js$/.test(f));
const quelle = (await import("node:fs")).readFileSync(resolve(esmDir, info), "utf8");
const alias = quelle.match(/\boverrides as ([\w$]+)/)[1];
const mod = await import(pathToFileURL(resolve(esmDir, info)).href);
const ov = mod[alias];
const je = {};
for (const [k, css] of Object.entries(ov).filter(([k]) => !k.startsWith('FINK-'))) {
  const fmt = await prettier.format(String(css), { parser: 'css' });
  let inC = false;
  je[k] = fmt.split('\n').filter((l) => { const t = l.trim(); if (!t) return false; if (inC) { if (t.includes('*/')) inC = false; return false; } if (t.startsWith('/*')) { if (!t.includes('*/')) inC = true; return false; } return true; }).length;
}
const zeilen = Object.values(je).reduce((a, b) => a + b, 0);
console.log(JSON.stringify({ zeilen, eintraege: Object.keys(je).length, je: Object.fromEntries(Object.entries(je).sort((a, b) => b[1] - a[1])) }));

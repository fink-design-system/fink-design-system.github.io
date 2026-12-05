/**
 * Zählt die Fink-eigenen Theme-Overrides (Export `z` = overrides des Chunks info-*.js aus
 * @fink-ui/components/dist/esm) nach einheitlicher Formatierung, wie die Stichprobe zählt.
 * Aufruf im Website-Ordner: node overrides-zeilen.mjs <Pfad zu dist/esm/info-*.js>
 */
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
const require = createRequire(`${process.cwd()}/package.json`);
const prettier = require('prettier');
const m = await import(pathToFileURL(process.argv[2]).href);
let total = 0;
const rows = [];
for (const [k, css] of Object.entries(m.z)) {
	const f = await prettier.format(String(css), { parser: 'css', useTabs: true, printWidth: 160 });
	const n = f.split('\n').filter((l) => l.trim() && !l.trim().startsWith('/*') && !l.trim().startsWith('*')).length;
	rows.push([k, n]);
	total += n;
}
rows.sort((a, b) => b[1] - a[1]);
console.log(rows.map((r) => r.join(' ')).join('\n'));
console.log('TOTAL', total, rows.length);

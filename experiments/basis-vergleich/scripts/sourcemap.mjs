/**
 * Zerlegt die beim Seitenaufruf geladenen Skripte jeder Variante per Source Map nach Herkunft
 * (KoliBri-Kern, einzelne KoliBri-Komponenten, Theme, Fink-Komponenten, React, …) und das KoliBri-Theme
 * je Komponente. Schreibt results/sourcemap.json und SOURCEMAP.md.
 * Voraussetzung: Build mit SOURCEMAP=1 (`pnpm spike:sourcemap` erledigt alles).
 *
 * Das npm-Paket @fink-ui/components liefert keine Source Maps; seine Chunks werden über ihre Dateinamen
 * zugeordnet (siehe scripts/quellen.mjs), die Gruppen sind dadurch grober als bei den anderen Varianten.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { chromium } from '@playwright/test';
import { pruneCss } from './kolibri-icon-prune.mjs';
import { bereit, startPreview } from './server.mjs';
import { attribute, classify, loadedScripts } from './quellen.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const finkSrc = process.env.FINK_SRC ?? resolve(root, '../../../component-library/packages/components/src');
const gz = (text) => gzipSync(text).length;
const kb = (n) => (n / 1024).toLocaleString('de-DE', { maximumFractionDigits: n < 10240 ? 1 : 0 });

const VARIANTS = [
	{ id: 'kolibri', name: 'Fink 0.1.1 (KoliBri 5.0.0-beta.3)', dist: 'dist', page: 'kolibri', port: 4391 },
	{ id: 'react-aria', name: 'React Aria', dist: 'dist', page: 'react-aria', port: 4391 },
	{ id: 'lion', name: 'Lion', dist: 'dist', page: 'lion', port: 4391 },
];

async function analyse() {
	const servers = [startPreview(4391)];
	await bereit([4391]);
	const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
	const out = {};
	try {
		for (const v of VARIANTS) {
			const groups = {};
			for (const path of await loadedScripts(browser, `http://localhost:${v.port}`, v.page)) {
				const attributed = await attribute(join(root, v.dist, path));
				const { code } = attributed;
				const result = attributed.result;
				const total = Buffer.byteLength(code);
				const zipped = gz(code);
				for (const [source, bytes] of result) {
					const [group, item] = classify(source);
					const g = (groups[group] ??= { bytes: 0, gzip: 0, items: {} });
					const share = (bytes / total) * zipped;
					g.bytes += bytes;
					g.gzip += share;
					const it = (g.items[item] ??= { bytes: 0, gzip: 0 });
					it.bytes += bytes;
					it.gzip += share;
				}
			}
			out[v.id] = { name: v.name, groups };
		}
	} finally {
		await browser.close();
		servers.forEach((s) => s.kill());
	}
	return out;
}

/** Theme je KoliBri-Komponente: gesamt, davon Icon-CSS, eigentliche Gestaltung, nach Kürzung. */
function themeByComponent() {
	const require = createRequire(join(root, 'package.json'));
	const themeFile = join(dirname(require.resolve('@public-ui/theme-default')), 'index.mjs');
	const code = readFileSync(themeFile, 'utf8');
	const keep = new Set();
	const dir = join(finkSrc, 'components');
	for (const entry of readdirSync(dir, { recursive: true, encoding: 'utf8' })) {
		if (entry.endsWith('.tsx')) for (const m of readFileSync(join(dir, entry), 'utf8').matchAll(/codicon-([a-z0-9-]+)/g)) keep.add(m[1]);
	}
	const names = {};
	for (const m of code.matchAll(/'(KOL-[A-Z-]+)': (css_248z\$?\w*)/g)) (names[m[2]] ??= []).push(m[1].toLowerCase());
	const rows = [];
	for (const m of code.matchAll(/^var (css_248z\$?\w*) = (".*");$/gm)) {
		const css = JSON.parse(m[2]);
		const noIcons = pruneCss(css, new Set()).replace(/\.codicon[^{}]*\{[^}]*\}|\.kolicon[^{}]*\{[^}]*\}/g, '');
		const pruned = pruneCss(css, keep);
		rows.push({
			components: names[m[1]] ?? ['(shared)'],
			total: Buffer.byteLength(css),
			icons: Buffer.byteLength(css) - Buffer.byteLength(noIcons),
			styling: Buffer.byteLength(noIcons),
			stylingGzip: gz(noIcons),
			pruned: Buffer.byteLength(pruned),
			prunedGzip: gz(pruned),
		});
	}
	return rows.sort((a, b) => b.total - a.total);
}

const loaded = await analyse();
const theme = themeByComponent();
mkdirSync(join(root, 'results'), { recursive: true });
writeFileSync(join(root, 'results/sourcemap.json'), `${JSON.stringify({ stand: new Date().toISOString().slice(0, 10), loaded, theme }, null, '\t')}\n`);

const md = ['# Woher die Größe kommt', '', `Stand ${new Date().toISOString().slice(0, 10)}. Erzeugt mit \`pnpm spike:sourcemap\`, nicht von Hand bearbeiten.`, ''];
md.push('Beim Seitenaufruf geladene Skripte, per Source Map ihrer Herkunft zugeordnet. Minifiziert in KB. „gzip“ ist der Anteil an der gzip-Größe des jeweiligen Chunks.');
md.push('Das npm-Paket `@fink-ui/components` liefert keine Source Maps; seine Chunks sind über die Dateinamen zugeordnet (Fink-Komponenten, KoliBri-Komponenten, übriger Stencil-Kern) und deshalb gröber gruppiert.', '');
md.push('## Übersicht', '');
const allGroups = [...new Set(Object.values(loaded).flatMap((v) => Object.keys(v.groups)))].sort((a, b) => Math.max(...Object.values(loaded).map((v) => v.groups[b]?.gzip ?? 0)) - Math.max(...Object.values(loaded).map((v) => v.groups[a]?.gzip ?? 0)));
md.push(`| Herkunft | ${VARIANTS.map((v) => `${v.name} (gzip)`).join(' | ')} |`, `| --- | ${VARIANTS.map(() => '---:').join(' | ')} |`);
for (const g of allGroups) md.push(`| ${g} | ${VARIANTS.map((v) => (loaded[v.id].groups[g] ? kb(loaded[v.id].groups[g].gzip) : '–')).join(' | ')} |`);
md.push(`| **Summe** | ${VARIANTS.map((v) => `**${kb(Object.values(loaded[v.id].groups).reduce((n, g) => n + g.gzip, 0))}**`).join(' | ')} |`, '');
for (const v of VARIANTS) {
	md.push(`## ${v.name}: Einträge je Herkunft`, '');
	for (const [g, data] of Object.entries(loaded[v.id].groups).sort((a, b) => b[1].gzip - a[1].gzip)) {
		const items = Object.entries(data.items).sort((a, b) => b[1].gzip - a[1].gzip);
		md.push(`- **${g}**: ${kb(data.bytes)} KB minifiziert, ${kb(data.gzip)} KB gzip. ${items.slice(0, 12).map(([n, d]) => `${n} ${kb(d.gzip)}`).join(', ')}${items.length > 12 ? `, … (${items.length} Einträge)` : ''}`);
	}
	md.push('');
}
md.push('## KoliBri-Theme je Komponente', '', 'Unkomprimiert in KB. „icons“ ist mitgeliefertes Icon-CSS (Font Awesome, Codicons, Kolicons, @font-face), „styles“ der Rest.', '');
md.push('| Komponente | Gesamt | davon icons | styles | styles gzip | nach Kürzung | nach Kürzung gzip |', '| --- | ---: | ---: | ---: | ---: | ---: | ---: |');
for (const r of theme) md.push(`| ${r.components.join(', ')} | ${kb(r.total)} | ${kb(r.icons)} | ${kb(r.styling)} | ${kb(r.stylingGzip)} | ${kb(r.pruned)} | ${kb(r.prunedGzip)} |`);
const sum = (k) => theme.reduce((n, r) => n + r[k], 0);
md.push(`| **Summe** | **${kb(sum('total'))}** | **${kb(sum('icons'))}** | **${kb(sum('styling'))}** | **${kb(sum('stylingGzip'))}** | **${kb(sum('pruned'))}** | **${kb(sum('prunedGzip'))}** |`, '');
writeFileSync(join(root, 'SOURCEMAP.md'), md.join('\n'));
console.log(md.join('\n'));

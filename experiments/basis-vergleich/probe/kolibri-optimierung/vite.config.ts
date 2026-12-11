import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { defineConfig } from 'vite';
/** Baut eine Seite mit Source Maps und Treemap nach dist-treemap/<NAME>/. SEITE=<Pfad ohne .html>, NAME=<Kurzname>. */
const root = resolve(import.meta.dirname, '../..');
const seite = process.env.SEITE!;
const name = process.env.NAME!;
/** THEME_SCHLANK=<Tags>: theme-default auf GLOBAL (ohne Codicon-/Font-Awesome-Klassen) und die genannten Komponenten kürzen. */
const schlank = (process.env.THEME_SCHLANK ?? '').split(',').filter(Boolean);
/** THEME_ALLE=1 (zusammen mit THEME_SCHLANK): alle Komponenten-Einträge behalten, nur die Icon-Klassen fallen weg. */
const alleBehalten = process.env.THEME_ALLE === '1';
const themeSchlank = {
	name: 'theme-schlank',
	enforce: 'pre' as const,
	transform(code: string, id: string) {
		if (!schlank.length || !/theme-default\/dist\/index\.mjs$/.test(id)) return null;
		const vars: Record<string, string> = {};
		for (const m of code.matchAll(/var (css_248z\$?\w*) = ("(?:[^"\\]|\\.)*");/g)) vars[m[1]] = m[2];
		const start = code.indexOf("createTheme('default', {");
		const ende = code.indexOf('}', start);
		let block = code.slice(start, ende);
		const behalten = new Set(['GLOBAL', ...schlank]);
		block = block.replace(/(GLOBAL|'[A-Z-]+'):\s*(css_248z\$?\w*)/g, (all, k, v) => (alleBehalten || behalten.has(k.replace(/'/g, '')) ? all : `${k}: ''`));
		const globalVar = block.match(/GLOBAL:\s*(css_248z\$?\w*)/)![1];
		const g: string = JSON.parse(vars[globalVar]);
		const ohneIcons = (g.match(/[^{}]+\{[^{}]*\}/g) ?? []).filter((r) => !/\.(codicon|fa|fa-[a-z]+)-[\w-]+/.test(r.split('{')[0])).join('');
		let out = code.slice(0, start) + block + code.slice(ende);
		out = out.replace(`var ${globalVar} = ${vars[globalVar]};`, `var ${globalVar} = ${JSON.stringify(ohneIcons)};`);
		for (const [v, lit] of Object.entries(vars)) if (v !== globalVar && !block.includes(v)) out = out.replace(`var ${v} = ${lit};`, '');
		return { code: out, map: null };
	},
};
export default defineConfig({
	root,
	plugins: [
		themeSchlank,
		react(),
		visualizer({ filename: resolve(root, `dist-treemap/${name}.html`), template: 'treemap', gzipSize: true, title: name }),
		visualizer({ filename: resolve(root, `dist-treemap/${name}.json`), template: 'raw-data', gzipSize: true }),
	],
	build: {
		outDir: resolve(root, `dist-treemap/${name}`),
		emptyOutDir: true,
		sourcemap: true,
		chunkSizeWarningLimit: 20000,
		rollupOptions: { input: { [name]: resolve(root, `${seite}.html`) } },
	},
});

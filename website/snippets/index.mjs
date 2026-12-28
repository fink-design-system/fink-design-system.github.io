/*
 * Code-Snippets der Live-Beispiele als virtuelle Module `virtual:snippets/de` und `virtual:snippets/en`:
 * Schlüssel → { react, html, css? }. Alles entsteht beim Build aus den Demos selbst; von Hand gepflegten Beispielcode
 * neben einer Demo gibt es nicht. Geprüft wird das Ergebnis in e2e/snippets.spec.ts.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { format } from 'prettier';
import { cssSnippet } from './css.mjs';
import { htmlSnippets, translator } from './html.mjs';
import { fileSource, reactSnippets, resetModules } from './react.mjs';
import { starterSources } from './starters.mjs';

const FILES = [
	...['fink', 'fink-extended', 'fink-more', 'kolibri', 'kolibri-more'].map((name) => `src/catalog/${name}.tsx`),
	...['data', 'feedback', 'forms', 'navigation'].map((name) => `src/patterns/${name}.tsx`),
];

const STYLE = { printWidth: 100, tabWidth: 2, useTabs: false, singleQuote: true };

export const createSnippets = async (root, language) => {
	resetModules();
	const { html, translate } = await htmlSnippets(root, language);
	const result = {};
	for (const file of FILES) {
		for (const [key, { code, classes, assignments }] of reactSnippets(join(root, file), { language, translate })) {
			const css = cssSnippet(join(root, 'src/styles/site.css'), classes);
			const markup = html.get(key)(assignments);
			result[key] = {
				react: (await format(code, { ...STYLE, parser: 'typescript' })).trimEnd(),
				html: (await format(markup, { ...STYLE, parser: 'html', singleQuote: false, htmlWhitespaceSensitivity: 'ignore' })).trimEnd(),
				...(css && { css: (await format(css, { ...STYLE, parser: 'css' })).trimEnd() }),
			};
		}
	}
	return result;
};

/** Komposition → Tabs für fink-code-block: ihre Dateien und die gemeinsamen Bausteine aus src/compositions, Hauptdatei zuerst. */
export const compositionSources = async (root, language) => {
	resetModules();
	const translate = await translator(root, language);
	const base = join(root, 'src/compositions');
	const tab = async (path) => {
		const css = path.endsWith('.css');
		const source = css ? readFileSync(join(base, path), 'utf8') : fileSource(join(base, path), { language, translate });
		return {
			label: path.split('/').pop(),
			filename: `compositions/${path}`,
			language: css ? 'css' : path.endsWith('.tsx') ? 'tsx' : 'ts',
			code: (await format(source, { ...STYLE, parser: css ? 'css' : 'typescript' })).trimEnd(),
		};
	};
	const shared = await Promise.all(['CompositionShell.tsx', 'createStore.ts', 'composition.css'].map(tab));
	const folders = readdirSync(base, { withFileTypes: true }).filter((entry) => entry.isDirectory());
	const entries = folders.map(async ({ name }) => {
		const files = readdirSync(join(base, name)).sort((a, b) => Number(b.endsWith('App.tsx')) - Number(a.endsWith('App.tsx')) || a.localeCompare(b));
		const own = await Promise.all(files.map((file) => tab(`${name}/${file}`)));
		const tabs = [...own];
		// Gemeinsame Bausteine binden einander ein (Hülle → Stylesheet), deshalb der Reihe nach gegen alle bisherigen Tabs.
		for (const entry of shared) {
			const path = `/${entry.label.replace(/\.tsx?$/, '')}'`;
			if (tabs.some(({ code }) => code.includes(path))) tabs.push(entry);
		}
		return [name, tabs];
	});
	return Object.fromEntries(await Promise.all(entries));
};

const PREFIX = 'virtual:snippets/';
const STARTERS = 'virtual:starters';
const COMPOSITIONS = 'virtual:compositions/';

/** Vite-Plugin für die virtuellen Module. */
export const snippets = () => {
	let root = process.cwd();
	return {
		name: 'fink-snippets',
		configResolved(config) {
			root = config.root;
		},
		resolveId: (id) => ([PREFIX, COMPOSITIONS].some((prefix) => id.startsWith(prefix)) || id === STARTERS ? `\0${id}` : undefined),
		async load(id) {
			if (id === `\0${STARTERS}`) return `export default ${JSON.stringify(starterSources(root))};`;
			if (id.startsWith(`\0${COMPOSITIONS}`)) return `export default ${JSON.stringify(await compositionSources(root, id.slice(COMPOSITIONS.length + 1)))};`;
			if (!id.startsWith(`\0${PREFIX}`)) return undefined;
			return `export default ${JSON.stringify(await createSnippets(root, id.slice(PREFIX.length + 1)))};`;
		},
		handleHotUpdate({ file, server }) {
			if (!/[\\/]src[\\/](catalog|patterns|i18n|site|styles)[\\/]/.test(file)) return;
			for (const language of ['de', 'en']) {
				const module = server.moduleGraph.getModuleById(`\0${PREFIX}${language}`);
				if (module) server.moduleGraph.invalidateModule(module);
			}
		},
	};
};

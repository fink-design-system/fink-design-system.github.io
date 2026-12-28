/*
 * Code-Snippets der Live-Beispiele als virtuelle Module `virtual:snippets/de` und `virtual:snippets/en`:
 * Schlüssel → { react, html?, css? }. Alles entsteht beim Build aus den Demos selbst; von Hand gepflegten Beispielcode
 * neben einer Demo gibt es nicht. Geprüft wird das Ergebnis in e2e/snippets.spec.ts.
 */
import { join } from 'node:path';
import { format } from 'prettier';
import { cssSnippet } from './css.mjs';
import { htmlSnippets } from './html.mjs';
import { reactSnippets, resetModules } from './react.mjs';
import { starterSources } from './starters.mjs';

const FILES = [
	...['fink', 'fink-extended', 'fink-more', 'kolibri', 'kolibri-more'].map((name) => `src/catalog/${name}.tsx`),
	...['data', 'feedback', 'forms', 'navigation'].map((name) => `src/patterns/${name}.tsx`),
];

/** Größer wird ein HTML-Beispiel nur durch erzeugte Massendaten (virtuelle Liste); dann zeigt nur der React-Code die Quelle. */
const MAX_HTML = 20_000;

const STYLE = { printWidth: 100, tabWidth: 2, useTabs: false, singleQuote: true };

export const createSnippets = async (root, language) => {
	resetModules();
	const { html, translate } = await htmlSnippets(root, language);
	const result = {};
	for (const file of FILES) {
		for (const [key, { code, classes }] of reactSnippets(join(root, file), { language, translate })) {
			const css = cssSnippet(join(root, 'src/styles/site.css'), classes);
			const markup = html.get(key);
			result[key] = {
				react: (await format(code, { ...STYLE, parser: 'typescript' })).trimEnd(),
				...(markup &&
					markup.length <= MAX_HTML && {
						html: (await format(markup, { ...STYLE, parser: 'html', singleQuote: false, htmlWhitespaceSensitivity: 'ignore' })).trimEnd(),
					}),
				...(css && { css: (await format(css, { ...STYLE, parser: 'css' })).trimEnd() }),
			};
		}
	}
	return result;
};

const PREFIX = 'virtual:snippets/';
const STARTERS = 'virtual:starters';

/** Vite-Plugin für die virtuellen Module. */
export const snippets = () => {
	let root = process.cwd();
	return {
		name: 'fink-snippets',
		configResolved(config) {
			root = config.root;
		},
		resolveId: (id) => (id.startsWith(PREFIX) || id === STARTERS ? `\0${id}` : undefined),
		async load(id) {
			if (id === `\0${STARTERS}`) return `export default ${JSON.stringify(starterSources(root))};`;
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

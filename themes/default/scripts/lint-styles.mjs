/*
 * Prüft die Overrides aller Themes mit den Stylelint-Regeln von Public UI. Die Overrides stehen als CSS-Strings in
 * TypeScript; das Skript liest sie aus dist (nach `pnpm build`), zieht den Anteil von @public-ui/theme-default ab und
 * schreibt je Theme und Komponente eine Datei in ein temporäres Verzeichnis, wie sie ein KoliBri-Theme in src/ hätte.
 */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import stylelint from 'stylelint';

const theme = await import(new URL('../dist/index.mjs', import.meta.url).href);
const grab = (factory) => {
	let map = {};
	factory((_name, m) => {
		map = m;
		return {};
	});
	return map;
};
const base = grab(theme.createTheme('base', {}));
const themes = { fink: theme.FINK };

const dir = mkdtempSync(join(tmpdir(), 'fink-styles-'));
for (const [name, factory] of Object.entries(themes)) {
	for (const [key, css] of Object.entries(grab(factory))) {
		const own = (css ?? '').slice((base[key] ?? '').length).trim();
		if (!own) continue;
		const target = key === 'GLOBAL' ? join(dir, name) : join(dir, name, 'src', 'components');
		mkdirSync(target, { recursive: true });
		writeFileSync(join(target, key === 'GLOBAL' ? 'global.scss' : `${key.toLowerCase()}.scss`), `${own}\n`);
	}
}

const { results, errored } = await stylelint.lint({
	files: `${dir}/**/*.scss`,
	config: {
		customSyntax: 'postcss-scss',
		plugins: ['@public-ui/stylelint-rules'],
		rules: {
			'kolibri/common-layer-name-convention': true,
			'kolibri/common-no-at-root': true,
			'kolibri/common-no-layer-in-reuse-files': true,
			'kolibri/common-no-root-selector': true,
			'kolibri/common-require-component-layer': [true, { layerName: 'kol-theme-component', pathPattern: '/src/components/' }],
		},
	},
});

let count = 0;
for (const result of results) {
	for (const warning of result.warnings) {
		count++;
		console.error(`${result.source.slice(dir.length + 1)}: ${warning.text}`);
	}
}
rmSync(dir, { recursive: true, force: true });
console.log(`Stylelint (Public UI): ${results.length} Override-Dateien geprüft, ${count} Befunde.`);
if (errored || count) process.exit(1);

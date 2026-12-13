/*
 * Prüft die Overrides aller Themes mit den Stylelint-Regeln von Public UI. Die Overrides stehen als CSS-Strings in
 * TypeScript; das Skript liest sie aus dist (nach `pnpm build`), zieht den Anteil von @public-ui/theme-default ab und
 * schreibt je Theme und Komponente eine Datei in ein temporäres Verzeichnis, wie sie ein KoliBri-Theme in src/ hätte.
 * Dazu kommt fink/no-custom-properties (scripts/stylelint-fink.mjs) als Warnung: Custom Properties sind im Theming
 * nicht empfohlen, aber möglich (ADR-15). Nur Fehler brechen den Lauf ab.
 */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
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
		// GLOBAL und PROPERTIES gelten für alle Komponenten, die übrigen Schlüssel je Komponente (mit Layer-Pflicht).
		const shared = key === 'GLOBAL' || key === 'PROPERTIES';
		const target = shared ? join(dir, name) : join(dir, name, 'src', 'components');
		mkdirSync(target, { recursive: true });
		writeFileSync(join(target, `${key.toLowerCase()}.scss`), `${own}\n`);
	}
}

const { results, errored } = await stylelint.lint({
	files: `${dir}/**/*.scss`,
	config: {
		customSyntax: 'postcss-scss',
		plugins: ['@public-ui/stylelint-rules', fileURLToPath(new URL('./stylelint-fink.mjs', import.meta.url))],
		rules: {
			'kolibri/common-layer-name-convention': true,
			'kolibri/common-no-at-root': true,
			'kolibri/common-no-layer-in-reuse-files': true,
			'kolibri/common-no-root-selector': true,
			'kolibri/common-require-component-layer': [true, { layerName: 'kol-theme-component', pathPattern: '/src/components/' }],
			'fink/no-custom-properties': [true, { severity: 'warning' }],
		},
	},
});

let errors = 0;
let warnings = 0;
for (const result of results) {
	for (const warning of result.warnings) {
		if (warning.severity === 'warning') warnings++;
		else errors++;
		console.error(`${result.source.slice(dir.length + 1)}: ${warning.severity === 'warning' ? 'Warnung: ' : ''}${warning.text}`);
	}
}
rmSync(dir, { recursive: true, force: true });
console.log(`Stylelint: ${results.length} Override-Dateien geprüft, ${errors} Fehler, ${warnings} Warnungen.`);
if (errored || errors) process.exit(1);

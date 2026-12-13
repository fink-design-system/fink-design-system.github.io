// Prüft die Theme-Schnittstelle: Die Registry liegt in @fink-ui/components, dieses Paket liefert das Fink-Theme
// (FINK_DEFAULT_THEME) und baut eigene Themes (defineFinkTheme), die addFinkThemes auch nach der Registrierung anmeldet.
// Grundlage sind die Builds beider Pakete (pnpm build).
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const themeDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const theme = await import(join(themeDir, 'dist/index.mjs'));
const registry = await import('@fink-ui/components/dist/themes.mjs');
const { buildFinkTheme, defineFinkTheme, FINK_DEFAULT_THEME, FINK_THEMES, hostOverrides } = theme;
const { addFinkThemes, getFinkBaseTheme, getFinkThemes, onFinkThemesChange, registerFinkTheme, setFinkThemeRegistrar, withTagNames } = registry;

/** Ruft ein KoliBri-Theme auf und liefert Name und Styles je Komponente. */
const grab = (factory) => {
	let result;
	factory((name, map) => {
		result = { name, map };
		return '';
	});
	return result;
};

test('eingebaut ist nur Fink; Tokens nur auf :host, nichts im Dokument (ADR-15)', () => {
	assert.deepEqual(
		FINK_THEMES.map((info) => info.name),
		['fink'],
	);
	assert.equal(existsSync(join(themeDir, 'tokens.css')), false);
	assert.doesNotMatch(readFileSync(join(themeDir, 'fink.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''), /:root|^\s*(html|body)\b/m);
	assert.match(FINK_DEFAULT_THEME.css, /^\/\*[^*]*\*\/\n:host \{\n/);
	assert.doesNotMatch(FINK_DEFAULT_THEME.css, /:root|data-theme/);
	assert.equal(grab(FINK_DEFAULT_THEME.theme).map.PROPERTIES.trim(), FINK_DEFAULT_THEME.css);
	const manifest = JSON.parse(readFileSync(join(themeDir, 'package.json'), 'utf8'));
	assert.deepEqual(Object.keys(manifest.dependencies ?? {}), ['@public-ui/theme-default']);
	assert.deepEqual(Object.keys(manifest.peerDependencies ?? {}).sort(), ['@fink-ui/components', '@public-ui/components']);
});

test('FINK_DEFAULT_THEME: Tokens, KoliBri-Theme und Bau eigener Themes für registerFinkTheme', async () => {
	assert.equal(FINK_DEFAULT_THEME.info.name, 'fink');
	assert.match(FINK_DEFAULT_THEME.css, /--fink-color-primary/);
	assert.equal(grab(FINK_DEFAULT_THEME.theme).name, 'fink');
	assert.equal(FINK_DEFAULT_THEME.build, buildFinkTheme);
	// Ohne Dokument (Node) nur Anmeldung; ein zweites, anderes Theme-Paket wird ignoriert.
	await registerFinkTheme(FINK_DEFAULT_THEME);
	await registerFinkTheme({ ...FINK_DEFAULT_THEME, info: { ...FINK_DEFAULT_THEME.info, name: 'other' } });
	assert.equal(getFinkBaseTheme(), FINK_DEFAULT_THEME);
	assert.equal(getFinkThemes()[0].name, 'fink');
});

test('defineFinkTheme: Grundlage und Ableitung', () => {
	const plain = defineFinkTheme({ name: 't-plain', label: 'Plain', base: 'kolibri', overrides: hostOverrides });
	assert.equal(plain.base, 'kolibri');
	assert.equal(plain.info.extends, undefined);
	const child = defineFinkTheme({ name: 't-child', label: 'Child', extends: 't-plain', tokens: { color: { primary: { light: '#006633', dark: '#66cc99' } } } });
	assert.equal(child.base, 'kolibri');
	assert.equal(child.info.extends, 't-plain');
	assert.match(child.css, /:host \{[\s\S]*--fink-color-primary: light-dark\(#006633, #66cc99\)/);
	const finkChild = defineFinkTheme({ name: 't-fink', label: 'Fink-Kind' });
	assert.equal(finkChild.base, 'fink');
	assert.equal(finkChild.info.extends, 'fink');
	assert.throws(() => defineFinkTheme({ name: 'fink', label: 'x' }), /eingebautes Theme/);
	assert.throws(() => defineFinkTheme({ name: 't-x', label: 'x', extends: 't-plain', base: 'kolibri' }), /zugleich/);
	assert.throws(() => defineFinkTheme({ name: 't-y', label: 'y', extends: 'telekom' }), /unbekanntes Theme/);
});

test('buildFinkTheme: Styles nach Grundlage, Overrides der Kette in Reihenfolge', async () => {
	const marker = '/* t-own */';
	const own = defineFinkTheme({ name: 't-build', label: 'Build', base: 'kolibri', overrides: { 'KOL-BUTTON': marker } });
	const kid = defineFinkTheme({ name: 't-build-kid', label: 'Kid', extends: 't-build', overrides: { 'KOL-BUTTON': '/* t-kid */' } });
	const built = grab(await buildFinkTheme(kid));
	assert.equal(built.name, 't-build-kid');
	assert.match(built.map['KOL-BUTTON'], /\/\* t-own \*\/\n\/\* t-kid \*\/$/);
	// KoliBri-Grundlage: keine Fink-Overrides; Fink-Grundlage: mit.
	const fink = grab(await buildFinkTheme(defineFinkTheme({ name: 't-build-fink', label: 'F' })));
	const plain = grab(await buildFinkTheme(own));
	assert.ok(fink.map['KOL-BUTTON'].length > plain.map['KOL-BUTTON'].length);
	// Fremdes KoliBri-Theme: dessen Styles plus Korrekturen (Icon-Schriften im GLOBAL).
	const foreign = (patch) => patch('foreign', { GLOBAL: '/* foreign */', 'KOL-BUTTON': '/* foreign button */' }, undefined, undefined);
	const external = grab(await buildFinkTheme(defineFinkTheme({ name: 't-foreign', label: 'Foreign', base: foreign })));
	assert.equal(external.name, 't-foreign');
	assert.match(external.map.GLOBAL, /^\/\* foreign \*\/\n[\s\S]*@font-face/);
	assert.equal(external.map['KOL-BUTTON'], '/* foreign button */');
	// Jede Grundlage bekommt die Tokens des Themes als :host-Block im PROPERTIES-Sheet.
	for (const map of [fink.map, plain.map, external.map]) assert.match(map.PROPERTIES, /:host \{[\s\S]*--fink-color-primary/);
});

test('withTagNames benennt Komponentenschlüssel um, GLOBAL und PROPERTIES bleiben', () => {
	const factory = (patch) => patch('x', { GLOBAL: 'g', PROPERTIES: 'p', 'KOL-BUTTON': 'b' }, undefined, undefined);
	const renamed = grab(withTagNames(factory, (tag) => tag.replace(/^kol-/, 'fink-')));
	assert.deepEqual(Object.keys(renamed.map).sort(), ['FINK-BUTTON', 'GLOBAL', 'PROPERTIES']);
});

test('addFinkThemes: idempotent, meldet Änderungen, registriert nachträglich nur neue Themes', async () => {
	const a = defineFinkTheme({ name: 't-late-a', label: 'A' });
	const b = defineFinkTheme({ name: 't-late-b', label: 'B' });
	let changes = 0;
	const off = onFinkThemesChange(() => changes++);
	await addFinkThemes([a]);
	const early = setFinkThemeRegistrar({
		themes: async (definitions) => {
			registered.push(...definitions.map((definition) => definition.info.name));
		},
		base: async () => {},
	});
	const registered = [];
	assert.ok(early.some((definition) => definition.info.name === 't-late-a'));
	await addFinkThemes([a, b]);
	await addFinkThemes([b]);
	off();
	await addFinkThemes([defineFinkTheme({ name: 't-late-c', label: 'C' })]);
	assert.deepEqual(registered, ['t-late-b', 't-late-c']);
	assert.equal(changes, 2);
	assert.ok(getFinkThemes().some((info) => info.name === 't-late-c' && info.custom));
});

/*
 * Theme-Namen, Tokens und eigene Themes (defineFinkTheme) ohne KoliBri-Import. Die Registry (addFinkThemes,
 * getFinkThemes …) liegt in @fink-ui/components; dieses Modul legt mit defineFinkTheme erzeugte Themes dort ab.
 */
import {
	FINK_THEME_NAME,
	getDefinedFinkTheme,
	storeDefinedFinkTheme,
	type FinkThemeBase,
	type FinkThemeDefinition,
	type FinkThemeInfo,
	type FinkThemeName,
} from '@fink-ui/components/dist/themes.mjs';
import { kolibriHooks, tokens as baseTokens, type TokenInfo, type TokenPath } from './tokens/generated.js';

export { FINK_THEME_NAME };
export type {
	BuiltInFinkThemeName,
	FinkKoliBriTheme,
	FinkThemeBase,
	FinkThemeDefinition,
	FinkThemeInfo,
	FinkThemeName,
} from '@fink-ui/components/dist/themes.mjs';

/** Das Theme dieses Pakets (mit eigenen Themes: getFinkThemes() aus @fink-ui/components). */
export const FINK_THEMES: FinkThemeInfo[] = [{ name: FINK_THEME_NAME, label: 'Fink', description: '', source: '', brand: false }];

type TokenTable = Record<TokenPath, TokenInfo>;

/** Ein Token-Wert: Farbe mit hell/dunkel, sonst ein einzelner Wert. */
export type FinkTokenValue = string | { light: string; dark: string } | { value: string };

/** Abweichende Tokens nach Gruppe und Name, z. B. { color: { primary: { light, dark } }, radius: { md: '4px' } }. */
export type FinkTokenOverrides = Record<string, Record<string, FinkTokenValue>>;

export interface DefineFinkThemeOptions {
	/** Name für data-theme und KoliBri, z. B. „acme“. Kleinbuchstaben, Ziffern und Bindestriche. */
	name: string;
	/** Anzeigename, z. B. im Theme-Umschalter. */
	label: string;
	/** Theme, das übernommen wird: Fink oder ein mit defineFinkTheme erzeugtes (Standard: „fink“). Nicht zusammen mit `base`. */
	extends?: FinkThemeName;
	/**
	 * Grundlage der KoliBri-Styles für ein Theme, das nicht von Fink abgeleitet ist (Standard: „fink“). Die Tokens kommen
	 * auch dann aus Fink; `tokens` und `overrides` gelten wie sonst.
	 */
	base?: FinkThemeBase;
	/** true für Nachbildungen fremder Design-Systeme (z. B. für die Gruppierung im Umschalter). */
	brand?: boolean;
	/** Abweichende Tokens; unbekannte Tokens sind ein Fehler. */
	tokens?: FinkTokenOverrides;
	/** Zusätzliches CSS je KoliBri-Komponente (Schlüssel wie „KOL-BUTTON“ oder „GLOBAL“), angehängt an das Elternteil. */
	overrides?: Record<string, string>;
	description?: string;
	source?: string;
}

const builtInTokens = (name: string): TokenTable | undefined => (name === FINK_THEME_NAME ? (baseTokens as TokenTable) : undefined);

const declarationsOf = (table: TokenTable): string =>
	[
		...Object.values(table).map((token) => [token.cssVar, token.light !== undefined ? `light-dark(${token.light}, ${token.dark})` : token.value] as const),
		...Object.entries(kolibriHooks),
	]
		.map(([key, value]) => `\t${key}: ${value};`)
		.join('\n');

/**
 * Erzeugt ein eigenes Theme. Abgeleitet (`extends`) übernimmt es Tokens, KoliBri-Overrides und Grundlage des
 * Elternteils, nur die angegebenen Abweichungen kommen hinzu. Mit `base` baut es auf den unveränderten KoliBri-Styles
 * oder einem anderen KoliBri-Theme auf. Angemeldet wird es mit addFinkThemes() – vor oder nach defineCustomElements() –
 * oder mit <FinkProvider themes={[…]}>.
 *
 * @example
 * const acme = defineFinkTheme({ name: 'acme', label: 'ACME', tokens: { color: { primary: { light: '#006633', dark: '#66cc99' } } } });
 * const amt = defineFinkTheme({ name: 'amt', label: 'Amt', base: BWSt });
 */
export const defineFinkTheme = (options: DefineFinkThemeOptions): FinkThemeDefinition => {
	const { name, label, tokens = {}, overrides = {}, description = '', source = '', brand = false } = options;
	if (!/^[a-z][a-z0-9-]*$/.test(name)) throw new Error(`defineFinkTheme: ungültiger Name „${name}“ (Kleinbuchstaben, Ziffern, Bindestriche).`);
	if (FINK_THEMES.some((theme) => theme.name === name)) throw new Error(`defineFinkTheme: „${name}“ ist ein eingebautes Theme.`);
	if (options.base !== undefined && options.extends !== undefined && options.extends !== FINK_THEME_NAME) {
		throw new Error(`defineFinkTheme: Theme „${name}“ kann nicht zugleich „${options.extends}“ erweitern und eine eigene Grundlage (base) haben.`);
	}
	const parentName = options.base === undefined ? (options.extends ?? FINK_THEME_NAME) : FINK_THEME_NAME;
	const parent = getDefinedFinkTheme(parentName);
	const parentTokens = builtInTokens(parentName) ?? (parent?.tokens as TokenTable | undefined);
	if (!parentTokens) throw new Error(`defineFinkTheme: Theme „${name}“ erweitert unbekanntes Theme „${parentName}“.`);
	const base: FinkThemeBase = options.base ?? parent?.base ?? FINK_THEME_NAME;
	// Auf Fink-Grundlage ist Fink das Elternteil; mit eigener Grundlage gibt es keins.
	const extendsName = options.base === undefined || options.base === FINK_THEME_NAME ? parentName : undefined;

	const table = structuredClone(parentTokens);
	for (const [group, entries] of Object.entries(tokens)) {
		for (const [key, value] of Object.entries(entries)) {
			const path = `${group}.${key}` as TokenPath;
			const current = table[path];
			if (!current) throw new Error(`defineFinkTheme: Theme „${name}“ setzt unbekanntes Token ${path}.`);
			const { cssVar, description: tokenDescription } = current;
			table[path] =
				typeof value === 'string'
					? { cssVar, description: tokenDescription, value }
					: 'light' in value
						? { cssVar, description: tokenDescription, light: value.light, dark: value.dark }
						: { cssVar, description: tokenDescription, value: value.value };
		}
	}

	const definition: FinkThemeDefinition = {
		info: { name, label, description, source, brand, ...(extendsName === undefined ? {} : { extends: extendsName }), custom: true },
		// Nur im Host (ADR-15): buildFinkTheme legt den Block in das PROPERTIES-Sheet des KoliBri-Themes.
		css: `/* stylelint-disable fink/no-custom-properties -- Tokens des Themes, nur auf :host (ADR-15) */\n:host {\n${declarationsOf(table)}\n}`,
		tokens: table,
		overrides,
		base,
	};
	storeDefinedFinkTheme(definition);
	return definition;
};

/** Bausteine für eigene Overrides (siehe defineFinkTheme). */
export {
	controlHeights,
	focusColor,
	focusForm,
	forComponents,
	hostOverrides,
	INPUT_COMPONENTS,
	linkStyle,
	mergeOverrides,
	navStates,
	neutralTableHeader,
	sharedOverrides,
	slimInputs,
	switchShape,
	tintedAlert,
} from './overrides.js';

export { cssVar, kolibriHooks, tokenDeclarations, tokens } from './tokens/generated.js';
export type { TokenInfo, TokenPath } from './tokens/generated.js';

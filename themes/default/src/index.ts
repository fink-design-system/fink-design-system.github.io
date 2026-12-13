import { getDefinedFinkTheme, type FinkBaseTheme } from '@fink-ui/components/dist/themes.mjs';
import { DEFAULT } from '@public-ui/theme-default';
import { hostCss } from './tokens/generated.js';
import { FINK_THEME_NAME, FINK_THEMES, type FinkKoliBriTheme, type FinkThemeDefinition } from './info.js';
import { mergeOverrides, overrides } from './overrides.js';
export * from './info.js';

type ThemePatch = Parameters<typeof DEFAULT>[0];
type ThemeMap = Parameters<ThemePatch>[1];

function withOverrides(map: ThemeMap, extra: Record<string, string>): ThemeMap {
	const merged: Record<string, string | undefined> = { ...map };
	for (const [key, css] of Object.entries(extra)) {
		merged[key] = `${merged[key] ?? ''}\n${css}`;
	}
	return merged as ThemeMap;
}

/**
 * Erzeugt ein KoliBri-Theme unter eigenem Namen: alle Styles von @public-ui/theme-default plus Overrides.
 * Fink entsteht auf diese Weise; die Optik kommt überwiegend aus den Tokens.
 */
export const createTheme =
	(name: string, extra: Record<string, string>): typeof DEFAULT =>
	(patch) =>
		DEFAULT((_name, map, options, features) => patch(name, withOverrides(map, extra), options, features));

/**
 * Das Fink-Theme: die vollständigen Styles von @public-ui/theme-default plus die Fink-Overrides. Die Tokens stehen als
 * :host-Block im PROPERTIES-Sheet, also in jedem Shadow Root und nicht im Dokument (ADR-15).
 */
export const FINK: typeof DEFAULT = createTheme(FINK_THEME_NAME, mergeOverrides(overrides, { PROPERTIES: hostCss }));

const fromTheme =
	(theme: FinkKoliBriTheme, name: string, extra: Record<string, string>): typeof DEFAULT =>
	(patch) =>
		theme((_name, map, options, features) => patch(name, withOverrides(map as ThemeMap, extra), options, features as never));

/**
 * Baut das KoliBri-Theme eines eigenen Themes: die Grundlage (Fink, KoliBri-Default oder ein fremdes KoliBri-Theme)
 * plus die Overrides der Kette von der Wurzel bis zum Kind. Asynchron, weil die Korrekturen für fremde KoliBri-Themes
 * (mit den Icon-Schriften) ein eigener Chunk sind, den nur solche Themes laden.
 */
export const buildFinkTheme = async (definition: FinkThemeDefinition): Promise<typeof DEFAULT> => {
	const chain: Array<Record<string, string>> = [];
	let current: FinkThemeDefinition | undefined = definition;
	while (current) {
		chain.unshift(current.overrides);
		const parent: string | undefined = current.info.extends;
		if (parent === undefined || parent === FINK_THEME_NAME) break;
		current = getDefinedFinkTheme(parent);
		if (!current) throw new Error(`Fink: Theme „${definition.info.name}“ erweitert unbekanntes Theme „${parent}“.`);
	}
	// Die Tokens des Themes (definition.css, ein :host-Block) stehen im PROPERTIES-Sheet, gleich welche Grundlage.
	const own = mergeOverrides(...chain, { PROPERTIES: definition.css });
	const { base } = definition;
	if (base === FINK_THEME_NAME) return createTheme(definition.info.name, mergeOverrides(overrides, own));
	if (base === 'kolibri') return createTheme(definition.info.name, own);
	const { externalThemeFixes } = await import('./external-fixes.js');
	return fromTheme(base, definition.info.name, mergeOverrides(externalThemeFixes, own));
};

/**
 * Das Theme-Paket für registerFinkTheme(): Tokens, KoliBri-Theme FINK und der Bau eigener Themes (defineFinkTheme).
 *
 * @example
 * import { registerFinkTheme } from '@fink-ui/components';
 * import { FINK_DEFAULT_THEME } from '@fink-ui/theme-default';
 * registerFinkTheme(FINK_DEFAULT_THEME);
 */
export const FINK_DEFAULT_THEME: FinkBaseTheme = {
	info: FINK_THEMES[0],
	css: hostCss,
	theme: FINK,
	build: buildFinkTheme,
};

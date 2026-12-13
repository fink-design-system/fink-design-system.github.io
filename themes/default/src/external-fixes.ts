import { ICON_FONT_CSS } from './icon-fonts.generated.js';
import { forComponents, INPUT_COMPONENTS, kolibriLogo, mergeOverrides, plainTooltip } from './overrides.js';

/**
 * Korrektur-Overrides für fremde KoliBri-Themes (base: <Theme>): deren Dunkelschema färben Teile des Textes schwarz
 * auf dunkler Fläche (axe color-contrast), und ihre Shadow Roots kennen die Icon-Schriften nicht. Unsere Textfarbe
 * und die Icon-Schriften stellen das ohne Eingriff in deren Pakete wieder her.
 */
export const externalThemeFixes: Record<string, string> = mergeOverrides(
	forComponents(INPUT_COMPONENTS, 'input { background-color: var(--fink-color-light); color: var(--fink-color-text) !important; }'),
	{
		GLOBAL: `${ICON_FONT_CSS}\n${plainTooltip}`,
		'KOL-KOLIBRI': kolibriLogo,
		'KOL-ALERT': '.kol-alert__content { background-color: var(--fink-color-light); color: var(--fink-color-text) !important; }',
	},
);

import { type FinkThemeDefinition } from '@fink-ui/react';
import { defineFinkTheme, type FinkTokenOverrides } from '@fink-ui/theme-default/info';
import { themeInfo } from './catalog';

/**
 * Stil-Adaption: die unveränderten KoliBri-Default-Styles plus die Overrides der Marke; die Tokens aus
 * tokens/<name>.json liegen auf der Fink-Basis und enthalten nur Abweichungen. Angaben aus dem Katalog.
 */
export const brandTheme = (name: string, tokens: object, overrides: Record<string, string>): FinkThemeDefinition => {
	const { label, description, source } = themeInfo(name);
	return defineFinkTheme({ name, label, description, source, brand: true, base: 'kolibri', tokens: tokens as FinkTokenOverrides, overrides });
};

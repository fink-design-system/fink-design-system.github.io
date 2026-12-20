import type { FinkThemeModule, FinkTokenOverrides } from '@fink-ui/components';
import info from './info';
import { thueringenOverrides } from './overrides';
import tokens from './tokens.json';

/**
 * Stil-Adaption: die unveränderten KoliBri-Default-Styles plus die Overrides der Marke; die Tokens liegen auf der
 * Fink-Basis und enthalten nur Abweichungen. Das Paket hängt nur an @fink-ui/components; die Werkzeuge zum Bauen
 * reicht die Website beim Laden ein.
 */
export default ((tools) =>
	tools.defineFinkTheme({ ...info, base: 'kolibri', tokens: tokens as FinkTokenOverrides, overrides: thueringenOverrides(tools) })) satisfies FinkThemeModule;

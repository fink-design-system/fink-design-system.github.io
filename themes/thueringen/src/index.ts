import { defineFinkTheme, type FinkTokenOverrides } from '@fink-ui/theme-default/info';
import info from './info';
import { thueringenOverrides } from './overrides';
import tokens from './tokens.json';

/**
 * Stil-Adaption: die unveränderten KoliBri-Default-Styles plus die Overrides der Marke; die Tokens liegen auf der
 * Fink-Basis und enthalten nur Abweichungen.
 */
export default defineFinkTheme({ ...info, base: 'kolibri', tokens: tokens as FinkTokenOverrides, overrides: thueringenOverrides });

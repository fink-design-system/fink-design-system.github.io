import type { FinkThemeModule } from '@fink-ui/components';
import { BWSt } from '@public-ui/theme-bwst';
import info from './info';

/*
 * Offizielles KoliBri-Theme bwst, Styling 1:1; Fink ergänzt Kontrast-Korrekturen und die Icon-Schriften. Das Paket hängt
 * nur an @fink-ui/components; die Werkzeuge zum Bauen reicht die Website beim Laden ein.
 */
export default (({ defineFinkTheme }) =>
	defineFinkTheme({
		...info,
		base: BWSt,
		overrides: {
			/* KoliBri ab 5.0.0-rc.0 zeigt den Wert des Single-Select in einem eigenen Span, der die Textfarbe des Felds nicht erbt. */
			'KOL-SINGLE-SELECT':
				'@layer kol-theme-component {\n\t.kol-single-select__value,\n\t.kol-single-select__placeholder {\n\t\tcolor: var(--color-text);\n\t}\n}',
		},
	})) satisfies FinkThemeModule;

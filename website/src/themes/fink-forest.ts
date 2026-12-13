import { defineFinkTheme } from '@fink-ui/theme-default/info';
import { themeInfo } from './catalog';

/**
 * Demo für ein abgeleitetes Theme: übernimmt Tokens und Overrides von Fink und ändert nur Grüntöne,
 * Fokus und Radius. Erscheint im Theme-Umschalter und im Vergleich auf der Seite „Theming“.
 */
export default defineFinkTheme({
	...themeInfo('fink-forest'),
	extends: 'fink',
	tokens: {
		color: {
			primary: { light: '#1d6b3c', dark: '#8fdcae' },
			'primary-variant': { light: '#14532d', dark: '#b9ecc9' },
			secondary: { light: '#e3f4e8', dark: '#1d3a28' },
			focus: { light: '#14532d', dark: '#b9ecc9' },
		},
		radius: { md: '6px', lg: '10px' },
	},
});

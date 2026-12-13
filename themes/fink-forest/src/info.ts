import type { FinkThemeInfo } from '@fink-ui/theme-default/info';

/** Angaben für Umschalter und Listen, ohne das Theme zu laden. */
export default {
	name: 'fink-forest',
	label: 'Fink Forest (abgeleitet)',
	description: 'Eigenes Theme, abgeleitet von Fink mit defineFinkTheme.',
	source: '',
	brand: false,
	extends: 'fink',
} satisfies FinkThemeInfo;

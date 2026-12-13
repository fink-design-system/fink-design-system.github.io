import type { FinkThemeInfo } from '@fink-ui/theme-default/info';

/** Angaben für Umschalter und Listen, ohne das Theme zu laden. */
export default {
	name: 'siemens-ix',
	label: 'Siemens iX (Classic)',
	description:
		'Stil-Adaption von Siemens iX, Classic-Theme (Token-Quelle: @siemens/ix 5.3, MIT, theme/classic-light.css und classic-dark.css). Keine Schriften, Logos oder Icons des Vorbilds; keine Verbindung zum Unternehmen.',
	source: 'https://ix.siemens.io',
	brand: true,
} satisfies FinkThemeInfo;

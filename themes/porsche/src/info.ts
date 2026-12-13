import type { FinkThemeInfo } from '@fink-ui/theme-default/info';

/** Angaben für Umschalter und Listen, ohne das Theme zu laden. */
export default {
	name: 'porsche',
	label: 'Porsche Design System',
	description:
		'Stil-Adaption des Porsche Design System v4 (Token-Quelle: @porsche-design-system/components-js 4.10, stylesheets/variables.css). Keine Schriften, Logos oder Icons des Vorbilds; keine Verbindung zum Unternehmen.',
	source: 'https://designsystem.porsche.com',
	brand: true,
} satisfies FinkThemeInfo;

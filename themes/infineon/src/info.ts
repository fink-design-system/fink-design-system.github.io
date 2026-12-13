import type { FinkThemeInfo } from '@fink-ui/theme-default/info';

/** Angaben für Umschalter und Listen, ohne das Theme zu laden. */
export default {
	name: 'infineon',
	label: 'Infineon Design System',
	description:
		'Stil-Nachbau des Infineon Design Systems (Quelle: @infineon/design-system-tokens 7.1.0, dist/_tokens.scss). Infineon setzt auf die Ocean-Palette; die Schrift Source Sans 3 ist frei verfügbar und bleibt erhalten.',
	source: 'https://github.com/Infineon/infineon-design-system-stencil',
	brand: true,
} satisfies FinkThemeInfo;

import type { FinkThemeInfo } from '@fink-ui/theme-default/info';

/** Angaben für Umschalter und Listen, ohne das Theme zu laden. */
export default {
	name: 'amsterdam',
	label: 'Amsterdam Design System',
	description:
		"Stil-Adaption des Amsterdam Design Systems (Quelle: @amsterdam/design-system-tokens 4.4.0, dist/index.json). Eckige Formen (Radius 0), Amsterdam-Blau als Interaktionsfarbe, 2-px-Konturen. 'Amsterdam Sans' wird durch eine System-Schrift ersetzt; ein Dunkelschema ist im Original nicht definiert — Dark-Werte sind abgeleitet.",
	source: 'https://github.com/Amsterdam/design-system',
	brand: true,
} satisfies FinkThemeInfo;

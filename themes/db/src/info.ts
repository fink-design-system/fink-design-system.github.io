import type { FinkThemeInfo } from '@fink-ui/theme-default/info';

/** Angaben für Umschalter und Listen, ohne das Theme zu laden. */
export default {
	name: 'db',
	label: 'DB UX Design System',
	description:
		'Stil-Adaption des DB UX Design System, Generation 3: Farben, Maße und Komponentenformen nach @db-ux/core-components 6.6.0 und @db-ux/db-theme 7.3.1 nachgebildet (u. a. eckige 40-px-Bedienelemente, Auswahl in Textfarbe, Tabs mit rotem Balken, Akkordeon als Liste). Keine Schriften, Logos oder Icons des Vorbilds; keine Verbindung zum Unternehmen.',
	source: 'https://design-system.deutschebahn.com',
	brand: true,
} satisfies FinkThemeInfo;

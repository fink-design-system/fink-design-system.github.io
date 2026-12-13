import type { FinkThemeInfo } from '@fink-ui/theme-default/info';

/** Angaben für Umschalter und Listen, ohne das Theme zu laden. */
export default {
	name: 'telekom',
	label: 'Telekom Scale',
	description:
		'Stil-Adaption von Telekom Scale / One Experience: Farben, Maße und Komponentenformen nach @telekom/scale-components 3.0.0-beta.162 nachgebildet (u. a. Floating-Label-Felder, Tab-Unterstreichung, Pagination, Switch). Keine Schriften, Logos oder Icons des Vorbilds; keine Verbindung zum Unternehmen.',
	source: 'https://github.com/telekom/scale',
	brand: true,
} satisfies FinkThemeInfo;

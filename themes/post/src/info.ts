import type { FinkThemeInfo } from '@fink-ui/theme-default/info';

/** Angaben für Umschalter und Listen, ohne das Theme zu laden. */
export default {
	name: 'post',
	label: 'Swiss Post Design System',
	description:
		'Stil-Adaption des Swiss Post Design Systems: Komponenten nach @swisspost/design-system-styles und -components 10.10.0 nachgebildet (u. a. schwarze Pill-Buttons, 64-px-Felder mit schwebendem Label, Meldungen mit 2-px-Rahmen, runde Pagination). Postgelb bleibt wie im Original der Marke vorbehalten. Die Schrift Swiss Post Sans ist lizenziert und wird ersetzt; keine Logos oder Icons des Vorbilds, keine Verbindung zum Unternehmen.',
	source: 'https://github.com/swisspost/design-system',
	brand: true,
} satisfies FinkThemeInfo;

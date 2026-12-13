import type { FinkThemeInfo } from '@fink-ui/theme-default/info';

/** Angaben für Umschalter und Listen, ohne das Theme zu laden. */
export default {
	name: 'tegel',
	label: 'Tegel (Scania)',
	description:
		'Stil-Adaption des Tegel Design Systems von Scania: Komponenten nach @scania/tegel 1.68.1 nachgebildet (u. a. 56-px-Buttons mit 4-px-Radius, graue Eingabefelder mit Linie unten, Meldungen mit 4-px-Kante links, Tabellen mit grauem Kopf). Die Schrift Scania Sans ist lizenziert und wird durch Inter ersetzt; keine Logos oder Icons des Vorbilds, keine Verbindung zum Unternehmen.',
	source: 'https://github.com/scania-digital-design-system/tegel',
	brand: true,
} satisfies FinkThemeInfo;

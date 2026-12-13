import type { FinkThemeInfo } from '@fink-ui/theme-default/info';

/** Angaben für Umschalter und Listen, ohne das Theme zu laden. */
export default {
	name: 'thueringen',
	label: 'Thüringen (TMBWWDG)',
	description:
		'Stil-Nachbau des Freistaat-Thüringen-CD, getragen vom Thüringer Ministerium für Wirtschaft, Wissenschaft und Digitale Gesellschaft (TMBWWDG, KoliBri-Mitgründer): Petrol als Primärfarbe, Koralle als Signalrot, Gelb-Akzent, graue Seitenfläche mit weißen Komponenten, 2px-Radien, gestrichelter Fokusring, Source Sans Pro, schwarze besuchte Links. Quellen: der offizielle Styleguide (thueringen.de/styleguide, Pattern Lab mit dem --th-*-Token-Satz) und das Markenhandbuch des Freistaats (April 2022 — dokumentiert CD-Blau #0089c1, Warm Red #e53517, Gold #ffcc00 und Source Sans Pro); Werte bestätigt gegen das kompilierte CSS von wirtschaft.thueringen.de. Ein Dark-Theme ist nicht definiert — alle Dark-Werte sind abgeleitet.',
	source: 'https://thueringen.de/styleguide/?p=dokumentation-intro',
	brand: true,
} satisfies FinkThemeInfo;

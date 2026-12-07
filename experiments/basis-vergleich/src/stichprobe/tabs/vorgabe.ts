/** Demo-Konfiguration der Tabs, für alle Varianten gleich. Prüfstand, zählt nicht zum Aufwand. */
export const REITER = {
	label: 'Antragsdetails',
	reiter: [
		{ label: 'Allgemein' },
		{ label: 'Fristen' },
		{ label: 'Unterlagen' },
		{ label: 'Bescheid', disabled: true },
	],
	inhalte: ['Stammdaten und Fördersumme des Antrags.', 'Die Frist endet am 31. März 2026.', 'Drei Nachweise wurden hochgeladen.', 'Der Bescheid ist noch nicht erstellt.'],
};

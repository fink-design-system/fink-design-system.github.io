/** Demo-Daten und Spaltenvergleiche der Tabelle, für alle Varianten gleich. Prüfstand, zählt nicht zum Aufwand. */
export interface Zeile {
	id: string;
	name: string;
	betrag: number;
}

export const TABELLE = {
	label: 'Anträge',
	spalten: [
		{ key: 'id', label: 'Aktenzeichen' },
		{ key: 'name', label: 'Antragsteller' },
		{ key: 'betrag', label: 'Betrag', textAlign: 'right' },
	],
	zeilen: [
		{ id: 'FD-0142', name: 'Mühlenwerk GmbH', betrag: 48000 },
		{ id: 'FD-0058', name: 'Stadtwerke Aurich', betrag: 12500 },
		{ id: 'FD-0201', name: 'Bürgerhaus West e. V.', betrag: 7200 },
		{ id: 'FD-0117', name: 'Grundschule Norderney', betrag: 23600 },
		{ id: 'FD-0189', name: 'Hafenamt Emden', betrag: 91000 },
	],
};

/** Vergleich je Spalte (aufsteigend). Die Anwendung liefert die Ordnung, die Komponente sortiert und zeigt den Zustand. */
export const vergleiche = {
	id: (a: Zeile, b: Zeile) => a.id.localeCompare(b.id),
	name: (a: Zeile, b: Zeile) => a.name.localeCompare(b.name),
	betrag: (a: Zeile, b: Zeile) => a.betrag - b.betrag,
};

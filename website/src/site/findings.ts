/**
 * Alle Findings aus den Messphasen des Basisvergleichs. Einträge bleiben stehen: Ein erledigtes Finding wird nicht
 * gelöscht, sondern bekommt einen neuen Stand samt Nachweis. Neue Findings kommen unten in ihrer Gruppe dazu.
 */
export type Stand = 'gelöst' | 'offen' | 'begründet' | 'nicht nachgeprüft';

export interface Finding {
	/** Kurzname: Komponente, Hebel oder Bereich. */
	wo: string;
	finding: string;
	/** Wann das Finding erstmals im Report stand. */
	seit: string;
	stand: Stand;
	nachweis: string;
	issue?: number;
}

export const findingGruppen: { id: string; titel: string; eintraege: Finding[] }[] = [
	{
		id: 'verhalten',
		titel: 'Verhalten von KoliBri und Fink',
		eintraege: [
			{
				wo: 'tabs',
				finding: 'Im Hochkontrastmodus sieht der Fokus auf dem gewählten Reiter aus wie die Auswahl (Hebel K10).',
				seit: '21.12.',
				stand: 'gelöst',
				nachweis: 'Seit KoliBri 5.1.0-rc.1 in allen drei Läufen bestanden.',
				issue: 11953,
			},
			{
				wo: 'input-text, input-checkbox',
				finding: '_hideLabel nachträglich gesetzt: kein Tooltip.',
				seit: '28.12.',
				stand: 'gelöst',
				nachweis: 'Seit KoliBri 5.1.0-rc.1 bestanden.',
				issue: 12063,
			},
			{
				wo: 'tabs',
				finding: 'Neu gesetzte _tabs oder _selected ziehen den Fokus in die Reiterleiste.',
				seit: '28.12.',
				stand: 'gelöst',
				nachweis: 'Seit KoliBri 5.1.0-rc.1 bestanden.',
				issue: 12064,
			},
			{
				wo: 'input-text, input-checkbox',
				finding: 'Der Info-Knopf wird Teil des Feldnamens.',
				seit: '28.12.',
				stand: 'offen',
				nachweis: 'Mit 5.1.0-rc.1 heißt das Feld „Vorname Info“.',
				issue: 12065,
			},
			{
				wo: 'input-checkbox',
				finding: 'onClick wird nie aufgerufen.',
				seit: '28.12.',
				stand: 'gelöst',
				nachweis: 'Seit KoliBri 5.1.0-rc.1 bestanden.',
				issue: 12066,
			},
			{
				wo: 'button',
				finding: 'name und value fehlen beim Absenden.',
				seit: '28.12.',
				stand: 'gelöst',
				nachweis: 'Seit KoliBri 5.1.0-rc.1 bestanden.',
				issue: 12067,
			},
			{
				wo: 'input-text',
				finding: 'Kein onBlur, wenn der Fokus das Feld über den Knopf im Feld verlässt.',
				seit: '28.12.',
				stand: 'gelöst',
				nachweis: 'KoliBri PR 12097. Ausnahme: Ein Klick vom Knopf auf eine freie Fläche löst kein onBlur aus.',
				issue: 12068,
			},
			{
				wo: 'pagination',
				finding: 'aria-current sitzt auf einem umschließenden div.',
				seit: '28.12.',
				stand: 'gelöst',
				nachweis: 'Seit KoliBri 5.1.0-rc.1 bestanden.',
				issue: 12069,
			},
			{
				wo: 'button',
				finding: '_inline hebt die Mindesthöhe von 44 Pixeln nicht auf.',
				seit: '28.12.',
				stand: 'begründet',
				nachweis: 'Bekannte Einschränkung in KNOWN_ISSUES (dort bei kol-link-button als beabsichtigt).',
				issue: 11717,
			},
			{
				wo: 'button, input-text, input-checkbox',
				finding: '_syncValueBySelector überträgt den Wert nicht.',
				seit: '28.12.',
				stand: 'begründet',
				nachweis: 'Nur experimentell und in 5.1.0-rc.1 intern; nicht mehr geprüft.',
			},
			{
				wo: 'fink-tag-input',
				finding: 'Enter oder Komma direkt nach der Eingabe leert das Feld nicht.',
				seit: '28.12.',
				stand: 'gelöst',
				nachweis: 'Seit Fink 0.11.0 in allen drei Läufen bestanden.',
			},
			{
				wo: 'kol-combobox',
				finding: 'Aufklappknopf ohne zugänglichen Namen.',
				seit: '11/2026',
				stand: 'gelöst',
				nachweis: 'Laut Erkenntnissen in KoliBri 4.6.0 behoben.',
			},
			{
				wo: 'Standardtexte',
				finding: 'filename-text und action-running enden auf drei Punkte.',
				seit: '11/2026',
				stand: 'gelöst',
				nachweis: 'Laut Erkenntnissen in 4.7.0-rc.1 behoben.',
				issue: 11601,
			},
			{
				wo: 'Übersetzungen',
				finding: 'register({ translations }) ersetzte alle Standardtexte.',
				seit: '11/2026',
				stand: 'gelöst',
				nachweis: 'Laut Erkenntnissen in KoliBri 4.6.0 behoben.',
				issue: 11602,
			},
			{
				wo: 'kol-input-file',
				finding: 'Der Dateiname wird mit Auslassungspunkten gekürzt.',
				seit: '11/2026',
				stand: 'nicht nachgeprüft',
				nachweis: 'Zuletzt offen; Fink überschreibt es im Theme.',
				issue: 11603,
			},
			{
				wo: 'Hosts',
				finding: 'KoliBris Notfall-Stil gibt jedem Host eine Hintergrundfarbe.',
				seit: '11/2026',
				stand: 'nicht nachgeprüft',
				nachweis: 'Laut Erkenntnissen im Fink-Theme überschrieben.',
			},
		],
	},
	{
		id: 'groesse',
		titel: 'Ladegröße und Aufbau',
		eintraege: [
			{
				wo: 'theme-default',
				finding: 'Das Icon-CSS steckt in 40 Komponentenstilen.',
				seit: '11/2026',
				stand: 'gelöst',
				nachweis: 'KoliBri 4.6.0: Icon-CSS nur noch einmal.',
				issue: 11623,
			},
			{
				wo: 'Kern',
				finding: '44 Komponenten laden markdown-it, genutzt wird es nur vom Badge.',
				seit: '11/2026',
				stand: 'gelöst',
				nachweis: 'Seit 4.7 eigener Renderer; im 5.1.0-rc.1-Paket kein markdown-it.',
				issue: 11627,
			},
			{
				wo: 'adopted-style-sheets',
				finding: 'Jede Kopie legt einen eigenen Theme-Speicher an, Komponenten bleiben ungestaltet.',
				seit: '11.12.',
				stand: 'gelöst',
				nachweis: '1.2.0-rc.11 übernimmt den vorhandenen Speicher (am Paketcode geprüft).',
			},
			{
				wo: 'theme-default',
				finding: 'Die Icon-Klassen liegen im globalen Stil, den jede Seite lädt.',
				seit: '11.12.',
				stand: 'offen',
				nachweis: 'Mit 5.1.0-rc.1 sind es 119 KB CSS unkomprimiert im geteilten Teil.',
			},
			{
				wo: 'Fink',
				finding: 'Fink lädt KoliBri über den Lazy-Loader mit vielen Anfragen.',
				seit: '11.12.',
				stand: 'offen',
				nachweis: 'Fink 0.11.0 nutzt weiter den Loader.',
			},
			{
				wo: 'Fink-Theme',
				finding: 'Die Overrides sind nicht je Komponente aufgeteilt.',
				seit: '11.12.',
				stand: 'nicht nachgeprüft',
				nachweis: 'Seit Fink 0.6.0 Fragment-Listen.',
			},
		],
	},
	{
		id: 'hebel',
		titel: 'Hebel aus dem Optimierungsplan',
		eintraege: [
			{
				wo: 'F1',
				finding: 'Die Fink-Schicht über KoliBri verschlanken.',
				seit: '07.12.',
				stand: 'offen',
				nachweis: 'Gewachsen: 43 → 48 KB auf der vollen Seite (28.12. → 30.12.).',
			},
			{
				wo: 'K1',
				finding: 'Theme-Stile je Komponente nachladen.',
				seit: '07.12.',
				stand: 'offen',
				nachweis: 'Das Theme lädt weiter vollständig (61 KB).',
				issue: 11956,
			},
			{
				wo: 'K2',
				finding: 'Datumswahl mit Kalender-Raster als Kernbaustein.',
				seit: '07.12.',
				stand: 'offen',
				nachweis: '5.1.0-rc.1 hat keinen Kalender-Baustein.',
				issue: 11957,
			},
			{
				wo: 'K3',
				finding: 'Tag-Eingabe, Einmalcode, Segment-Auswahl, Splitter, Stepper, Tour, Bewertung, Karussell aufnehmen.',
				seit: '07.12.',
				stand: 'offen',
				nachweis: 'Keiner davon ist in 5.1.0-rc.1.',
			},
			{
				wo: 'K4',
				finding: 'kol-input-file: Dateiliste mit Entfernen und Größenbegrenzung.',
				seit: '07.12.',
				stand: 'offen',
				nachweis: 'Beide Eigenschaften fehlen in 5.1.0-rc.1.',
				issue: 11958,
			},
			{
				wo: 'K5',
				finding: 'Langsame Farbübergänge im Default-Theme entschärfen.',
				seit: '07.12.',
				stand: 'offen',
				nachweis: '5.1.0-rc.1 setzt weiter 62-mal 0,5 s.',
				issue: 11959,
			},
			{
				wo: 'K6',
				finding: 'Prüfnachweise je Komponente veröffentlichen.',
				seit: '07.12.',
				stand: 'nicht nachgeprüft',
				nachweis: 'Prozessthema, nicht messbar in diesem Prüfstand.',
				issue: 11960,
			},
			{
				wo: 'K7',
				finding: 'Ökosystem und Sichtbarkeit stärken.',
				seit: '07.12.',
				stand: 'offen',
				nachweis: '296 GitHub-Sterne gegen 1.983 bis 16.185 (30.12.).',
			},
			{
				wo: 'K8',
				finding: 'Fokus- und Tastaturmuster als Helfer exportieren.',
				seit: '07.12.',
				stand: 'nicht nachgeprüft',
				nachweis: 'Idee ohne Messwert.',
				issue: 11961,
			},
			{
				wo: 'K9',
				finding: 'Badge-Farben aus dem Theme statt nur Hex-Werten.',
				seit: '07.12.',
				stand: 'offen',
				nachweis: 'kol-badge hat weiter nur _color; #9311 ist als nicht geplant geschlossen.',
				issue: 10915,
			},
		],
	},
	{
		id: 'headless',
		titel: 'Headless-Basen',
		eintraege: [
			{
				wo: 'React Aria, table',
				finding: 'Pfeiltasten wandern über Zeilen statt zwischen den Auswahlfeldern.',
				seit: '28.12.',
				stand: 'offen',
				nachweis: 'Scheitert in jedem Lauf; Blättern und Auswahl schwanken.',
			},
			{
				wo: 'Base UI, combobox',
				finding: 'Pos1 und Ende springen nicht in der Liste.',
				seit: '28.12.',
				stand: 'offen',
				nachweis: 'Stand 31.12. weiter nicht bestanden.',
			},
			{ wo: 'Lion, button', finding: 'name und value fehlen beim Absenden.', seit: '28.12.', stand: 'offen', nachweis: 'Stand 31.12. weiter nicht bestanden.' },
			{ wo: 'Base UI', finding: 'Kein Kalender-Baustein.', seit: '07.12.', stand: 'offen', nachweis: '14 Kalender-Prüfungen ohne Baustein.' },
		],
	},
	{
		id: 'methode',
		titel: 'Messmethode (Review vom 05.12.)',
		eintraege: [
			'Hochrechnung füllte Lücken pauschal.',
			'Anzeige-Bausteine galten für Headless-Basen als kostenlos.',
			'Gezählter und gemessener Fink-Stand passten nicht zusammen.',
			'Texte und Helfer wurden pauschal verteilt.',
			'test.fixme versteckte unfertige Nachbauten.',
			'Ein Lauf mit Wiederholungen verdeckte Schwankungen.',
			'Grundlast und Schriften waren vermischt.',
			'Prüfstand-Code zählte mit.',
			'Die Zeilenzahl hing von der Formatierung ab.',
			'Reportseite mit veralteten, von Hand kopierten Zahlen.',
		].map((finding, i) => ({ wo: `R${i + 1}`, finding, seit: '05.12.', stand: 'gelöst' as const, nachweis: 'Behoben laut REVIEW.md.' })),
	},
];

/** Kennzahlen je Messlauf; „–“: in diesem Lauf nicht gemessen. Bisherige Zeilen nicht ändern, neue anhängen. */
export const messlaeufe = [
	{ datum: '11.12.', kolibri: '5.0.0-beta.7', stichprobe: '251/251', vollumfang: '–', fink: '–', kb: 193 },
	{ datum: '21.12.', kolibri: '5.0.0-rc.0', stichprobe: '250/251', vollumfang: '–', fink: '–', kb: 196 },
	{ datum: '28.12.', kolibri: '5.0.0', stichprobe: '250/251', vollumfang: '141/155', fink: '165/180', kb: 197 },
	{ datum: '30.12.', kolibri: '5.1.0-rc.1', stichprobe: '251/251', vollumfang: '148/155', fink: '173/180', kb: 189 },
	{ datum: '31.12.', kolibri: '5.1.0-rc.1', stichprobe: '–', vollumfang: '149/152', fink: '174/177', kb: '–' },
] as const;

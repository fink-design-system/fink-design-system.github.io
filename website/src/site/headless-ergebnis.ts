/**
 * Messwerte des Headless-Vergleichs, erzeugt aus dem Experiment experiments/basis-vergleich
 * (scripts/stichprobe-website.mjs, Quellen: results/stichprobe.json und results/hochrechnung.json).
 * Stand 2026-12-05, Fink-Quellen am Tag v0.1.1. Nicht von Hand bearbeiten.
 */

export interface HeadlessErgebnis {
	stand: string;
	finkTag: string;
	versionen: Record<string, string>;
	code: Record<string, Record<string, number | null>>;
	geladen: Record<string, { gesamt: number; ohneSchriften: number; schriften: number }>;
	pruefungen: Record<string, Record<string, number>>;
	hochrechnung: {
		arten: {
			art: string;
			name: string;
			n: number;
			adoptiert: number;
			eigen: number;
			fink: number;
			'react-aria': number | null;
			lion: number | null;
			ark: number | null;
			'base-ui': number | null;
		}[];
		summen: Record<string, number>;
		offen: Record<string, string[]>;
	};
}

export const headlessErgebnis: HeadlessErgebnis = {
	stand: '2026-12-05',
	finkTag: 'v0.1.1',
	versionen: {
		fink: 'Fink 0.1.1 (KoliBri 5.0.0-beta.3)',
		'react-aria': 'React Aria 1.22.1',
		lion: 'Lion 0.27.0',
		ark: 'Ark UI 5.40.1',
		'base-ui': 'Base UI 1.0.0-rc.0',
	},
	code: {
		'input-text': {
			fink: null,
			'react-aria': 86,
			lion: 88,
			ark: 78,
			'base-ui': 78,
		},
		dialog: {
			fink: null,
			'react-aria': 37,
			lion: 50,
			ark: 46,
			'base-ui': 48,
		},
		tabs: {
			fink: null,
			'react-aria': 77,
			lion: 96,
			ark: 78,
			'base-ui': 78,
		},
		'table-stateful': {
			fink: null,
			'react-aria': 102,
			lion: 131,
			ark: 132,
			'base-ui': 132,
		},
		calendar: {
			fink: 314,
			'react-aria': 205,
			lion: 195,
			ark: 228,
		},
		paar: {
			'react-aria': 458,
			lion: 477,
		},
	},
	geladen: {
		'stichprobe/leer-fink': {
			gesamt: 514,
			ohneSchriften: 514,
			schriften: 0,
		},
		'stichprobe/leer-react-aria': {
			gesamt: 66,
			ohneSchriften: 66,
			schriften: 0,
		},
		'stichprobe/leer-lion': {
			gesamt: 12,
			ohneSchriften: 12,
			schriften: 0,
		},
		'stichprobe/leer-ark': {
			gesamt: 66,
			ohneSchriften: 66,
			schriften: 0,
		},
		'stichprobe/leer-base-ui': {
			gesamt: 65,
			ohneSchriften: 65,
			schriften: 0,
		},
		'stichprobe/input-text-fink': {
			gesamt: 738,
			ohneSchriften: 738,
			schriften: 0,
		},
		'stichprobe/input-text-react-aria': {
			gesamt: 166,
			ohneSchriften: 166,
			schriften: 0,
		},
		'stichprobe/input-text-lion': {
			gesamt: 57,
			ohneSchriften: 57,
			schriften: 0,
		},
		'stichprobe/input-text-ark': {
			gesamt: 128,
			ohneSchriften: 128,
			schriften: 0,
		},
		'stichprobe/input-text-base-ui': {
			gesamt: 100,
			ohneSchriften: 100,
			schriften: 0,
		},
		'stichprobe/dialog-fink': {
			gesamt: 729,
			ohneSchriften: 729,
			schriften: 0,
		},
		'stichprobe/dialog-react-aria': {
			gesamt: 166,
			ohneSchriften: 166,
			schriften: 0,
		},
		'stichprobe/dialog-lion': {
			gesamt: 56,
			ohneSchriften: 56,
			schriften: 0,
		},
		'stichprobe/dialog-ark': {
			gesamt: 128,
			ohneSchriften: 128,
			schriften: 0,
		},
		'stichprobe/dialog-base-ui': {
			gesamt: 100,
			ohneSchriften: 100,
			schriften: 0,
		},
		'stichprobe/tabs-fink': {
			gesamt: 719,
			ohneSchriften: 719,
			schriften: 0,
		},
		'stichprobe/tabs-react-aria': {
			gesamt: 166,
			ohneSchriften: 166,
			schriften: 0,
		},
		'stichprobe/tabs-lion': {
			gesamt: 56,
			ohneSchriften: 56,
			schriften: 0,
		},
		'stichprobe/tabs-ark': {
			gesamt: 128,
			ohneSchriften: 128,
			schriften: 0,
		},
		'stichprobe/tabs-base-ui': {
			gesamt: 100,
			ohneSchriften: 100,
			schriften: 0,
		},
		'stichprobe/table-stateful-fink': {
			gesamt: 766,
			ohneSchriften: 762,
			schriften: 5,
		},
		'stichprobe/table-stateful-react-aria': {
			gesamt: 166,
			ohneSchriften: 166,
			schriften: 0,
		},
		'stichprobe/table-stateful-lion': {
			gesamt: 56,
			ohneSchriften: 56,
			schriften: 0,
		},
		'stichprobe/table-stateful-ark': {
			gesamt: 128,
			ohneSchriften: 128,
			schriften: 0,
		},
		'stichprobe/table-stateful-base-ui': {
			gesamt: 100,
			ohneSchriften: 100,
			schriften: 0,
		},
		'stichprobe/calendar-fink': {
			gesamt: 791,
			ohneSchriften: 719,
			schriften: 72,
		},
		'stichprobe/calendar-react-aria': {
			gesamt: 166,
			ohneSchriften: 166,
			schriften: 0,
		},
		'stichprobe/calendar-lion': {
			gesamt: 57,
			ohneSchriften: 57,
			schriften: 0,
		},
		'stichprobe/calendar-ark': {
			gesamt: 128,
			ohneSchriften: 128,
			schriften: 0,
		},
		'stichprobe/calendar-base-ui': {
			gesamt: 100,
			ohneSchriften: 100,
			schriften: 0,
		},
		'stichprobe/alle-fink': {
			gesamt: 868,
			ohneSchriften: 791,
			schriften: 76,
		},
		'stichprobe/alle-react-aria': {
			gesamt: 166,
			ohneSchriften: 166,
			schriften: 0,
		},
		'stichprobe/alle-lion': {
			gesamt: 57,
			ohneSchriften: 57,
			schriften: 0,
		},
		'stichprobe/alle-ark': {
			gesamt: 129,
			ohneSchriften: 129,
			schriften: 0,
		},
		'stichprobe/alle-base-ui': {
			gesamt: 100,
			ohneSchriften: 100,
			schriften: 0,
		},
		kolibri: {
			gesamt: 651,
			ohneSchriften: 579,
			schriften: 72,
		},
		'react-aria': {
			gesamt: 162,
			ohneSchriften: 162,
			schriften: 0,
		},
		lion: {
			gesamt: 73,
			ohneSchriften: 73,
			schriften: 0,
		},
	},
	pruefungen: {
		Fink: {
			bestanden: 53,
			schwankend: 0,
			fehlgeschlagen: 0,
			abweichung: 0,
			'baustein-fehlt': 0,
			'pruefstand-grenze': 0,
		},
		'React Aria': {
			bestanden: 53,
			schwankend: 0,
			fehlgeschlagen: 0,
			abweichung: 0,
			'baustein-fehlt': 0,
			'pruefstand-grenze': 0,
		},
		Lion: {
			bestanden: 53,
			schwankend: 0,
			fehlgeschlagen: 0,
			abweichung: 0,
			'baustein-fehlt': 0,
			'pruefstand-grenze': 0,
		},
		'Ark UI': {
			bestanden: 53,
			schwankend: 0,
			fehlgeschlagen: 0,
			abweichung: 0,
			'baustein-fehlt': 0,
			'pruefstand-grenze': 0,
		},
		'Base UI': {
			bestanden: 39,
			schwankend: 0,
			fehlgeschlagen: 0,
			abweichung: 0,
			'baustein-fehlt': 14,
			'pruefstand-grenze': 0,
		},
	},
	hochrechnung: {
		arten: [
			{
				art: 'einfach',
				name: 'Einfache Bedien- und Formularelemente',
				n: 18,
				adoptiert: 14,
				eigen: 4,
				fink: 476,
				'react-aria': 1548,
				lion: 1584,
				ark: 1404,
				'base-ui': 1404,
			},
			{
				art: 'eingabe',
				name: 'Zusammengesetzte Eingaben',
				n: 10,
				adoptiert: 4,
				eigen: 6,
				fink: 1117,
				'react-aria': 2290,
				lion: 2390,
				ark: null,
				'base-ui': null,
			},
			{
				art: 'overlay',
				name: 'Überlagerungen',
				n: 9,
				adoptiert: 5,
				eigen: 4,
				fink: 806,
				'react-aria': 333,
				lion: 450,
				ark: 414,
				'base-ui': 432,
			},
			{
				art: 'struktur',
				name: 'Navigation und Aufklapp-Struktur',
				n: 12,
				adoptiert: 9,
				eigen: 3,
				fink: 490,
				'react-aria': 924,
				lion: 1152,
				ark: 936,
				'base-ui': 936,
			},
			{
				art: 'sammlung',
				name: 'Datensammlungen und Tabellen',
				n: 9,
				adoptiert: 2,
				eigen: 7,
				fink: 1487,
				'react-aria': 918,
				lion: 1179,
				ark: 1188,
				'base-ui': 1188,
			},
			{
				art: 'datum',
				name: 'Datumswahl',
				n: 2,
				adoptiert: 1,
				eigen: 1,
				fink: 302,
				'react-aria': 410,
				lion: 390,
				ark: 456,
				'base-ui': null,
			},
			{
				art: 'ruhe',
				name: 'Anzeige, Status und Layout',
				n: 37,
				adoptiert: 15,
				eigen: 22,
				fink: 2857,
				'react-aria': null,
				lion: null,
				ark: null,
				'base-ui': null,
			},
		],
		summen: {
			fink: 7535,
			'react-aria': 6423,
			lion: 7145,
			ark: 4398,
			'base-ui': 3960,
		},
		offen: {
			fink: [],
			'react-aria': ['Anzeige, Status und Layout (37)'],
			lion: ['Anzeige, Status und Layout (37)'],
			ark: ['Zusammengesetzte Eingaben (10)', 'Anzeige, Status und Layout (37)'],
			'base-ui': ['Zusammengesetzte Eingaben (10)', 'Datumswahl (2)', 'Anzeige, Status und Layout (37)'],
		},
	},
} as const;

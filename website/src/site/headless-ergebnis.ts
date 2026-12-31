/**
 * Messwerte des Headless-Vergleichs, erzeugt aus dem Experiment experiments/basis-vergleich
 * (scripts/stichprobe-website.mjs, Quellen: results/stichprobe.json, hochrechnung.json, modelle.json, kolibri-pur.json,
 * adapter-probe.json, overrides.json, sterne.json und paar-umfang.json).
 * Stand 2026-12-31, Fink-Quellen am Tag v0.12.0. Nicht von Hand bearbeiten.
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
	modelle: {
		kolibri: number;
		finkOverrides: number;
		kolibriMitOverrides: number;
		anzeigeAdoptiertA: number;
		A: Record<string, number>;
		B: Record<string, number>;
		C: Record<string, number>;
	};
	overrides: { zeilen: number; eintraege: number };
	kolibriPur: { react: Record<string, number>; reactOhneLoader: Record<string, number>; wc: Record<string, number> };
	paarUmfang: { gezaehlt: number; gleicherUmfang: number; mehrumfang: { was: string; zeilen: number }[]; kolibriUmgehung: number };
	adapterProbe: { import: string; kb: number; klassen: number }[];
	sterne: Record<string, number>;
}

export const headlessErgebnis: HeadlessErgebnis = {
	stand: '2026-12-31',
	finkTag: 'v0.12.0',
	versionen: {
		fink: 'Fink 0.12.0 (KoliBri 5.1.0-rc.2)',
		'react-aria': 'React Aria 1.23.0',
		lion: 'Lion 0.29.1',
		ark: 'Ark UI 5.40.3',
		'base-ui': 'Base UI 1.10.0',
	},
	code: {
		'input-text': {
			fink: 0,
			'react-aria': 86,
			lion: 88,
			ark: 78,
			'base-ui': 78,
		},
		dialog: {
			fink: 0,
			'react-aria': 37,
			lion: 50,
			ark: 46,
			'base-ui': 48,
		},
		tabs: {
			fink: 0,
			'react-aria': 77,
			lion: 96,
			ark: 78,
			'base-ui': 78,
		},
		'table-stateful': {
			fink: 0,
			'react-aria': 102,
			lion: 131,
			ark: 132,
			'base-ui': 132,
		},
		calendar: {
			fink: 338,
			'react-aria': 205,
			lion: 195,
			ark: 228,
		},
		paar: {
			fink: 655,
			'react-aria': 458,
			lion: 477,
		},
	},
	geladen: {
		'stichprobe/leer-fink': {
			gesamt: 182,
			ohneSchriften: 182,
			schriften: 0,
		},
		'stichprobe/leer-react-aria': {
			gesamt: 69,
			ohneSchriften: 69,
			schriften: 0,
		},
		'stichprobe/leer-lion': {
			gesamt: 7,
			ohneSchriften: 7,
			schriften: 0,
		},
		'stichprobe/leer-ark': {
			gesamt: 68,
			ohneSchriften: 68,
			schriften: 0,
		},
		'stichprobe/leer-base-ui': {
			gesamt: 68,
			ohneSchriften: 68,
			schriften: 0,
		},
		'stichprobe/input-text-fink': {
			gesamt: 234,
			ohneSchriften: 234,
			schriften: 0,
		},
		'stichprobe/input-text-react-aria': {
			gesamt: 79,
			ohneSchriften: 79,
			schriften: 0,
		},
		'stichprobe/input-text-lion': {
			gesamt: 30,
			ohneSchriften: 30,
			schriften: 0,
		},
		'stichprobe/input-text-ark': {
			gesamt: 73,
			ohneSchriften: 73,
			schriften: 0,
		},
		'stichprobe/input-text-base-ui': {
			gesamt: 76,
			ohneSchriften: 76,
			schriften: 0,
		},
		'stichprobe/dialog-fink': {
			gesamt: 225,
			ohneSchriften: 225,
			schriften: 0,
		},
		'stichprobe/dialog-react-aria': {
			gesamt: 89,
			ohneSchriften: 89,
			schriften: 0,
		},
		'stichprobe/dialog-lion': {
			gesamt: 18,
			ohneSchriften: 18,
			schriften: 0,
		},
		'stichprobe/dialog-ark': {
			gesamt: 89,
			ohneSchriften: 89,
			schriften: 0,
		},
		'stichprobe/dialog-base-ui': {
			gesamt: 87,
			ohneSchriften: 87,
			schriften: 0,
		},
		'stichprobe/tabs-fink': {
			gesamt: 214,
			ohneSchriften: 214,
			schriften: 0,
		},
		'stichprobe/tabs-react-aria': {
			gesamt: 99,
			ohneSchriften: 99,
			schriften: 0,
		},
		'stichprobe/tabs-lion': {
			gesamt: 10,
			ohneSchriften: 10,
			schriften: 0,
		},
		'stichprobe/tabs-ark': {
			gesamt: 81,
			ohneSchriften: 81,
			schriften: 0,
		},
		'stichprobe/tabs-base-ui': {
			gesamt: 79,
			ohneSchriften: 79,
			schriften: 0,
		},
		'stichprobe/table-stateful-fink': {
			gesamt: 261,
			ohneSchriften: 256,
			schriften: 5,
		},
		'stichprobe/table-stateful-react-aria': {
			gesamt: 125,
			ohneSchriften: 125,
			schriften: 0,
		},
		'stichprobe/table-stateful-lion': {
			gesamt: 9,
			ohneSchriften: 9,
			schriften: 0,
		},
		'stichprobe/table-stateful-ark': {
			gesamt: 70,
			ohneSchriften: 70,
			schriften: 0,
		},
		'stichprobe/table-stateful-base-ui': {
			gesamt: 69,
			ohneSchriften: 69,
			schriften: 0,
		},
		'stichprobe/calendar-fink': {
			gesamt: 290,
			ohneSchriften: 218,
			schriften: 72,
		},
		'stichprobe/calendar-react-aria': {
			gesamt: 105,
			ohneSchriften: 105,
			schriften: 0,
		},
		'stichprobe/calendar-lion': {
			gesamt: 25,
			ohneSchriften: 25,
			schriften: 0,
		},
		'stichprobe/calendar-ark': {
			gesamt: 112,
			ohneSchriften: 112,
			schriften: 0,
		},
		'stichprobe/calendar-base-ui': {
			gesamt: 68,
			ohneSchriften: 68,
			schriften: 0,
		},
		'stichprobe/alle-fink': {
			gesamt: 291,
			ohneSchriften: 287,
			schriften: 5,
		},
		'stichprobe/alle-react-aria': {
			gesamt: 139,
			ohneSchriften: 139,
			schriften: 0,
		},
		'stichprobe/alle-lion': {
			gesamt: 43,
			ohneSchriften: 43,
			schriften: 0,
		},
		'stichprobe/alle-ark': {
			gesamt: 97,
			ohneSchriften: 97,
			schriften: 0,
		},
		'stichprobe/alle-base-ui': {
			gesamt: 100,
			ohneSchriften: 100,
			schriften: 0,
		},
		kolibri: {
			gesamt: 326,
			ohneSchriften: 254,
			schriften: 72,
		},
		'react-aria': {
			gesamt: 162,
			ohneSchriften: 162,
			schriften: 0,
		},
		lion: {
			gesamt: 65,
			ohneSchriften: 65,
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
				fink: 543,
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
				fink: 1252,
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
				fink: 903,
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
				fink: 555,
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
				fink: 1656,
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
				fink: 330,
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
				fink: 3349,
				'react-aria': null,
				lion: null,
				ark: null,
				'base-ui': null,
			},
		],
		summen: {
			fink: 8588,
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
	modelle: {
		kolibri: 8588,
		finkOverrides: 192,
		kolibriMitOverrides: 8780,
		anzeigeAdoptiertA: 2283,
		A: {
			'react-aria': 12055,
			lion: 12777,
			ark: 12370,
			'base-ui': 12262,
		},
		B: {
			'react-aria': 14275,
			lion: 14677,
			ark: 14373,
			'base-ui': 14257,
		},
		C: {
			'react-aria': 11062,
			lion: 11814,
			ark: 11257,
			'base-ui': 11149,
		},
	},
	overrides: {
		zeilen: 192,
		eintraege: 14,
	},
	kolibriPur: {
		react: {
			leer: 158,
			'input-text': 268,
			dialog: 253,
			tabs: 238,
			'table-stateful': 318,
			alle: 361,
		},
		reactOhneLoader: {
			leer: 132,
			'input-text': 194,
			dialog: 188,
			tabs: 183,
			'table-stateful': 224,
			alle: 239,
		},
		wc: {
			leer: 93,
			'input-text': 142,
			dialog: 133,
			tabs: 124,
			'table-stateful': 163,
			alle: 191,
		},
	},
	paarUmfang: {
		gezaehlt: 655,
		gleicherUmfang: 583,
		mehrumfang: [
			{
				was: 'Sprachwechsel zur Laufzeit (Tag-Eingabe, Datei-Upload, Chip)',
				zeilen: 20,
			},
			{
				was: 'Umschaltbarer Filter-Chip mit Anzahl und Icons (fink-chip kann mehr als die entfernbare Marke)',
				zeilen: 24,
			},
			{
				was: 'Farbhelfer, die das Paar nicht nutzt (Mischen, Kontrast, Tönung; gebraucht von Status und Avatar-Gruppe)',
				zeilen: 25,
			},
			{
				was: 'Farbauflösung beim Server-Rendering (@fink-ui/hydrate)',
				zeilen: 3,
			},
		],
		kolibriUmgehung: 28,
	},
	adapterProbe: [
		{
			import: "KolBadge aus '@public-ui/react'",
			kb: 58,
			klassen: 2,
		},
		{
			import: "FinkBadge aus '@fink-ui/react'",
			kb: 21,
			klassen: 0,
		},
		{
			import: "kol-badge direkt aus '@public-ui/components/dist/components'",
			kb: 38,
			klassen: 2,
		},
	],
	sterne: {
		fink: 296,
		'react-aria': 16185,
		lion: 1983,
		ark: 5523,
		'base-ui': 11790,
	},
} as const;

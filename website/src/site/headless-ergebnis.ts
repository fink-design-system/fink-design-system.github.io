/**
 * Messwerte des Headless-Vergleichs, erzeugt aus dem Experiment experiments/basis-vergleich
 * (scripts/stichprobe-website.mjs, Quellen: results/stichprobe.json, hochrechnung.json, modelle.json, kolibri-pur.json,
 * adapter-probe.json, overrides.json, sterne.json und paar-umfang.json).
 * Stand 2026-12-07, Fink-Quellen am Tag v0.1.8. Nicht von Hand bearbeiten.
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
	stand: '2026-12-07',
	finkTag: 'v0.1.8',
	versionen: {
		fink: 'Fink 0.1.8 (KoliBri 5.0.0-beta.6)',
		'react-aria': 'React Aria 1.23.0',
		lion: 'Lion 0.28.0',
		ark: 'Ark UI 5.40.1',
		'base-ui': 'Base UI 1.9.0',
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
			fink: 314,
			'react-aria': 205,
			lion: 195,
			ark: 228,
		},
		paar: {
			fink: 615,
			'react-aria': 458,
			lion: 477,
		},
	},
	geladen: {
		'stichprobe/leer-fink': {
			gesamt: 279,
			ohneSchriften: 279,
			schriften: 0,
		},
		'stichprobe/leer-react-aria': {
			gesamt: 70,
			ohneSchriften: 70,
			schriften: 0,
		},
		'stichprobe/leer-lion': {
			gesamt: 7,
			ohneSchriften: 7,
			schriften: 0,
		},
		'stichprobe/leer-ark': {
			gesamt: 70,
			ohneSchriften: 70,
			schriften: 0,
		},
		'stichprobe/leer-base-ui': {
			gesamt: 69,
			ohneSchriften: 69,
			schriften: 0,
		},
		'stichprobe/input-text-fink': {
			gesamt: 390,
			ohneSchriften: 390,
			schriften: 0,
		},
		'stichprobe/input-text-react-aria': {
			gesamt: 81,
			ohneSchriften: 81,
			schriften: 0,
		},
		'stichprobe/input-text-lion': {
			gesamt: 30,
			ohneSchriften: 30,
			schriften: 0,
		},
		'stichprobe/input-text-ark': {
			gesamt: 74,
			ohneSchriften: 74,
			schriften: 0,
		},
		'stichprobe/input-text-base-ui': {
			gesamt: 79,
			ohneSchriften: 79,
			schriften: 0,
		},
		'stichprobe/dialog-fink': {
			gesamt: 375,
			ohneSchriften: 375,
			schriften: 0,
		},
		'stichprobe/dialog-react-aria': {
			gesamt: 92,
			ohneSchriften: 92,
			schriften: 0,
		},
		'stichprobe/dialog-lion': {
			gesamt: 18,
			ohneSchriften: 18,
			schriften: 0,
		},
		'stichprobe/dialog-ark': {
			gesamt: 92,
			ohneSchriften: 92,
			schriften: 0,
		},
		'stichprobe/dialog-base-ui': {
			gesamt: 89,
			ohneSchriften: 89,
			schriften: 0,
		},
		'stichprobe/tabs-fink': {
			gesamt: 361,
			ohneSchriften: 361,
			schriften: 0,
		},
		'stichprobe/tabs-react-aria': {
			gesamt: 102,
			ohneSchriften: 102,
			schriften: 0,
		},
		'stichprobe/tabs-lion': {
			gesamt: 10,
			ohneSchriften: 10,
			schriften: 0,
		},
		'stichprobe/tabs-ark': {
			gesamt: 83,
			ohneSchriften: 83,
			schriften: 0,
		},
		'stichprobe/tabs-base-ui': {
			gesamt: 80,
			ohneSchriften: 80,
			schriften: 0,
		},
		'stichprobe/table-stateful-fink': {
			gesamt: 448,
			ohneSchriften: 443,
			schriften: 5,
		},
		'stichprobe/table-stateful-react-aria': {
			gesamt: 128,
			ohneSchriften: 128,
			schriften: 0,
		},
		'stichprobe/table-stateful-lion': {
			gesamt: 9,
			ohneSchriften: 9,
			schriften: 0,
		},
		'stichprobe/table-stateful-ark': {
			gesamt: 71,
			ohneSchriften: 71,
			schriften: 0,
		},
		'stichprobe/table-stateful-base-ui': {
			gesamt: 70,
			ohneSchriften: 70,
			schriften: 0,
		},
		'stichprobe/calendar-fink': {
			gesamt: 410,
			ohneSchriften: 338,
			schriften: 72,
		},
		'stichprobe/calendar-react-aria': {
			gesamt: 108,
			ohneSchriften: 108,
			schriften: 0,
		},
		'stichprobe/calendar-lion': {
			gesamt: 25,
			ohneSchriften: 25,
			schriften: 0,
		},
		'stichprobe/calendar-ark': {
			gesamt: 116,
			ohneSchriften: 116,
			schriften: 0,
		},
		'stichprobe/calendar-base-ui': {
			gesamt: 69,
			ohneSchriften: 69,
			schriften: 0,
		},
		'stichprobe/alle-fink': {
			gesamt: 493,
			ohneSchriften: 488,
			schriften: 5,
		},
		'stichprobe/alle-react-aria': {
			gesamt: 142,
			ohneSchriften: 142,
			schriften: 0,
		},
		'stichprobe/alle-lion': {
			gesamt: 44,
			ohneSchriften: 44,
			schriften: 0,
		},
		'stichprobe/alle-ark': {
			gesamt: 99,
			ohneSchriften: 99,
			schriften: 0,
		},
		'stichprobe/alle-base-ui': {
			gesamt: 102,
			ohneSchriften: 102,
			schriften: 0,
		},
		kolibri: {
			gesamt: 443,
			ohneSchriften: 372,
			schriften: 72,
		},
		'react-aria': {
			gesamt: 164,
			ohneSchriften: 164,
			schriften: 0,
		},
		lion: {
			gesamt: 67,
			ohneSchriften: 67,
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
				fink: 477,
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
				fink: 2863,
				'react-aria': null,
				lion: null,
				ark: null,
				'base-ui': null,
			},
		],
		summen: {
			fink: 7542,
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
		kolibri: 7542,
		finkOverrides: 178,
		kolibriMitOverrides: 7720,
		anzeigeAdoptiertA: 1952,
		A: {
			'react-aria': 11238,
			lion: 11960,
			ark: 11553,
			'base-ui': 11417,
		},
		B: {
			'react-aria': 13061,
			lion: 13463,
			ark: 13159,
			'base-ui': 13015,
		},
		C: {
			'react-aria': 10576,
			lion: 11328,
			ark: 10771,
			'base-ui': 10635,
		},
	},
	overrides: {
		zeilen: 178,
		eintraege: 14,
	},
	kolibriPur: {
		react: {
			leer: 196,
			'input-text': 305,
			dialog: 290,
			tabs: 277,
			'table-stateful': 358,
			alle: 400,
		},
		reactOhneLoader: {
			leer: 166,
			'input-text': 227,
			dialog: 221,
			tabs: 218,
			'table-stateful': 258,
			alle: 273,
		},
		wc: {
			leer: 129,
			'input-text': 177,
			dialog: 169,
			tabs: 160,
			'table-stateful': 200,
			alle: 227,
		},
	},
	paarUmfang: {
		gezaehlt: 615,
		gleicherUmfang: 546,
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
		],
		kolibriUmgehung: 28,
	},
	adapterProbe: [
		{
			import: "KolBadge aus '@public-ui/react-v19'",
			kb: 56,
			klassen: 2,
		},
		{
			import: "FinkBadge aus '@fink-ui/react'",
			kb: 56,
			klassen: 2,
		},
		{
			import: "kol-badge direkt aus '@public-ui/components/dist/components'",
			kb: 37,
			klassen: 2,
		},
	],
	sterne: {
		fink: 292,
		'react-aria': 16111,
		lion: 1980,
		ark: 5499,
		'base-ui': 11584,
	},
} as const;

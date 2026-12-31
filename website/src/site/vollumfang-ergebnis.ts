/** Erzeugt von experiments/basis-vergleich/scripts/vollumfang-website.mjs, nicht von Hand ändern. */
export const vollumfang = {
	stand: '2026-12-31',
	komponenten: 97,
	hochrechnung: [
		{
			id: 'react-aria',
			mittel: 24000,
			min: 21200,
			max: 28300,
			ohneFormular: 22300,
			kb: 890,
			kbGesamt: 959,
		},
		{
			id: 'lion',
			mittel: 19000,
			min: 15900,
			max: 23400,
			ohneFormular: 17300,
			kb: 496,
			kbGesamt: 504,
		},
		{
			id: 'ark',
			mittel: 23600,
			min: 20600,
			max: 28100,
			ohneFormular: 21900,
			kb: 519,
			kbGesamt: 588,
		},
		{
			id: 'base-ui',
			mittel: 23200,
			min: 20300,
			max: 27500,
			ohneFormular: 21500,
			kb: 361,
			kbGesamt: 429,
		},
	],
	finkKb: 822,
	finkKbGesamt: 1004,
	ariaLeichter: 11,
	sammlungProzent: [26, 27, 24, 24],
	gemeinsam: [204, 119, 122, 127, 125],
	bilanz: {
		fink: {
			alle: 177,
			bestanden: 169,
		},
		kolibri: {
			alle: 152,
			bestanden: 145,
		},
		nachbauten: [
			{
				alle: 177,
				bestanden: 176,
			},
			{
				alle: 177,
				bestanden: 176,
			},
			{
				alle: 177,
				bestanden: 177,
			},
			{
				alle: 177,
				bestanden: 176,
			},
		],
	},
	code: [
		{
			id: 'input-text',
			werte: [0, 616, 580, 616, 617],
		},
		{
			id: 'button',
			werte: [0, 242, 211, 242, 242],
		},
		{
			id: 'input-checkbox',
			werte: [0, 305, 283, 307, 308],
		},
		{
			id: 'combobox',
			werte: [0, 174, 193, 179, 181],
		},
		{
			id: 'tag-input',
			werte: [180, 173, 155, 158, 158],
		},
		{
			id: 'dialog',
			werte: [0, 214, 138, 214, 203],
		},
		{
			id: 'tabs',
			werte: [0, 215, 140, 208, 205],
		},
		{
			id: 'pagination',
			werte: [0, 190, 133, 249, 190],
		},
		{
			id: 'table-stateful',
			werte: [0, 701, 570, 617, 617],
		},
		{
			id: 'calendar',
			werte: [338, 423, 227, 449, 473],
		},
		{
			id: 'alert',
			werte: [0, 100, 65, 100, 100],
		},
		{
			id: 'card',
			werte: [0, 98, 54, 98, 98],
		},
	],
	seiteKb: [
		{
			id: 'fink',
			leer: 182.5,
			zuwachs: 140.5,
		},
		{
			id: 'react-aria',
			leer: 68.6,
			zuwachs: 134,
		},
		{
			id: 'lion',
			leer: 7.3,
			zuwachs: 80,
		},
		{
			id: 'ark',
			leer: 68.5,
			zuwachs: 94.2,
		},
		{
			id: 'base-ui',
			leer: 67.7,
			zuwachs: 81.4,
		},
	],
	pruefungen: [
		{
			id: 'input-text',
			werte: ['30/32', '30/32', '32/32', '32/32', '32/32', '32/32'],
		},
		{
			id: 'button',
			werte: ['13/15', '13/15', '15/15', '14/15', '15/15', '15/15'],
		},
		{
			id: 'input-checkbox',
			werte: ['18/19', '18/19', '19/19', '19/19', '19/19', '19/19'],
		},
		{
			id: 'combobox',
			werte: ['14/16', '14/16', '16/16', '16/16', '16/16', '15/16'],
		},
		{
			id: 'tag-input',
			werte: ['10/11', '–', '11/11', '11/11', '11/11', '11/11'],
		},
		{
			id: 'dialog',
			werte: ['11/11', '11/11', '11/11', '11/11', '11/11', '11/11'],
		},
		{
			id: 'tabs',
			werte: ['15/15', '15/15', '15/15', '15/15', '15/15', '15/15'],
		},
		{
			id: 'pagination',
			werte: ['11/11', '11/11', '11/11', '11/11', '11/11', '11/11'],
		},
		{
			id: 'table-stateful',
			werte: ['17/17', '17/17', '16/17', '17/17', '17/17', '17/17'],
		},
		{
			id: 'calendar',
			werte: ['14/14', '–', '14/14', '14/14', '14/14', '14/14'],
		},
		{
			id: 'alert',
			werte: ['8/8', '8/8', '8/8', '8/8', '8/8', '8/8'],
		},
		{
			id: 'card',
			werte: ['8/8', '8/8', '8/8', '8/8', '8/8', '8/8'],
		},
	],
} as const;

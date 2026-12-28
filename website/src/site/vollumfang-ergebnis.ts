/** Erzeugt von experiments/basis-vergleich/scripts/vollumfang-website.mjs, nicht von Hand ändern. */
export const vollumfang = {
	stand: '2026-12-28',
	komponenten: 97,
	hochrechnung: [
		{
			id: 'react-aria',
			mittel: 24000,
			min: 21200,
			max: 28300,
			kb: 890,
		},
		{
			id: 'lion',
			mittel: 19000,
			min: 15900,
			max: 23400,
			kb: 496,
		},
		{
			id: 'ark',
			mittel: 23600,
			min: 20600,
			max: 28100,
			kb: 519,
		},
		{
			id: 'base-ui',
			mittel: 23200,
			min: 20300,
			max: 27500,
			kb: 361,
		},
	],
	finkKb: 814,
	bilanz: {
		fink: {
			alle: 179,
			bestanden: 164,
		},
		kolibri: {
			alle: 154,
			bestanden: 141,
		},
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
			werte: [0, 298, 281, 305, 306],
		},
		{
			id: 'combobox',
			werte: [0, 174, 193, 179, 181],
		},
		{
			id: 'tag-input',
			werte: [378, 173, 155, 158, 158],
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
			werte: [475, 423, 227, 449, 473],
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
			leer: 181.5,
			zuwachs: 138.4,
		},
		{
			id: 'react-aria',
			leer: 68.6,
			zuwachs: 133.9,
		},
		{
			id: 'lion',
			leer: 7.3,
			zuwachs: 80,
		},
		{
			id: 'ark',
			leer: 68.5,
			zuwachs: 94.1,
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
			werte: ['29/33', '29/33', '33/33', '33/33', '33/33', '33/33'],
		},
		{
			id: 'button',
			werte: ['13/15', '13/15', '15/15', '15/15', '15/15', '15/15'],
		},
		{
			id: 'input-checkbox',
			werte: ['16/20', '16/20', '20/20', '20/20', '20/20', '20/20'],
		},
		{
			id: 'combobox',
			werte: ['16/16', '16/16', '16/16', '16/16', '16/16', '15/16'],
		},
		{
			id: 'tag-input',
			werte: ['9/11', '–', '11/11', '11/11', '11/11', '11/11'],
		},
		{
			id: 'dialog',
			werte: ['11/11', '11/11', '11/11', '11/11', '11/11', '11/11'],
		},
		{
			id: 'tabs',
			werte: ['13/15', '13/15', '15/15', '15/15', '15/15', '15/15'],
		},
		{
			id: 'pagination',
			werte: ['10/11', '10/11', '11/11', '11/11', '11/11', '11/11'],
		},
		{
			id: 'table-stateful',
			werte: ['17/17', '17/17', '14/17', '17/17', '17/17', '17/17'],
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

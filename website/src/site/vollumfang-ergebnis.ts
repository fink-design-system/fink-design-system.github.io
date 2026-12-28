/** Erzeugt von experiments/basis-vergleich/scripts/vollumfang-website.mjs, nicht von Hand ändern. */
export const vollumfang = {
	stand: '2026-12-28',
	komponenten: 97,
	hochrechnung: [
		{
			id: 'react-aria',
			mittel: 23900,
			min: 21200,
			max: 28300,
			kb: 889,
		},
		{
			id: 'lion',
			mittel: 18900,
			min: 15900,
			max: 23400,
			kb: 495,
		},
		{
			id: 'ark',
			mittel: 23500,
			min: 20500,
			max: 28100,
			kb: 518,
		},
		{
			id: 'base-ui',
			mittel: 23100,
			min: 20300,
			max: 27500,
			kb: 360,
		},
	],
	code: [
		{
			id: 'input-text',
			werte: [0, 616, 580, 616, 617],
		},
		{
			id: 'button',
			werte: [0, 241, 210, 241, 241],
		},
		{
			id: 'input-checkbox',
			werte: [0, 294, 278, 302, 303],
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
			zuwachs: 138.5,
		},
		{
			id: 'react-aria',
			leer: 68.6,
			zuwachs: 133.8,
		},
		{
			id: 'lion',
			leer: 7.3,
			zuwachs: 79.9,
		},
		{
			id: 'ark',
			leer: 68.5,
			zuwachs: 94.1,
		},
		{
			id: 'base-ui',
			leer: 67.7,
			zuwachs: 81.3,
		},
	],
	pruefungen: [
		{
			id: 'input-text',
			werte: ['28/31', '31/31', '31/31', '31/31', '31/31'],
		},
		{
			id: 'button',
			werte: ['13/14', '14/14', '14/14', '14/14', '14/14'],
		},
		{
			id: 'input-checkbox',
			werte: ['13/16', '16/16', '16/16', '16/16', '16/16'],
		},
		{
			id: 'combobox',
			werte: ['16/16', '16/16', '16/16', '16/16', '15/16'],
		},
		{
			id: 'tag-input',
			werte: ['9/11', '11/11', '11/11', '11/11', '11/11'],
		},
		{
			id: 'dialog',
			werte: ['11/11', '11/11', '11/11', '11/11', '11/11'],
		},
		{
			id: 'tabs',
			werte: ['13/14', '14/14', '14/14', '14/14', '14/14'],
		},
		{
			id: 'pagination',
			werte: ['7/10', '10/10', '10/10', '10/10', '10/10'],
		},
		{
			id: 'table-stateful',
			werte: ['17/17', '16/17', '17/17', '17/17', '17/17'],
		},
		{
			id: 'calendar',
			werte: ['14/14', '14/14', '14/14', '14/14', '14/14'],
		},
		{
			id: 'alert',
			werte: ['8/8', '8/8', '8/8', '8/8', '8/8'],
		},
		{
			id: 'card',
			werte: ['8/8', '8/8', '8/8', '8/8', '8/8'],
		},
	],
} as const;

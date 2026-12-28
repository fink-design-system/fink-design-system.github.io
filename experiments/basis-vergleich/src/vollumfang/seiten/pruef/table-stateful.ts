import { log } from '../../../stichprobe/ereignis';

const text = (key: string) => (a: any, b: any) => String(a[key]).localeCompare(String(b[key]), 'de');
const VERGLEICH: Record<string, (a: any, b: any) => number> = { name: text('name'), ort: text('ort'), betrag: (a, b) => a.betrag - b.betrag };
const zeile = (id: string, name: string, ort: string, betrag: number) => ({ id, name, ort, betrag });

export const pruef = {
	start: {
		label: 'Anträge',
		headers: { horizontal: [[{ key: 'name', label: 'Name' }, { key: 'ort', label: 'Ort' }, { key: 'betrag', label: 'Betrag', textAlign: 'right' }]] },
		data: [zeile('1', 'Dora', 'Emden', 300), zeile('2', 'Anna', 'Leer', 100), zeile('3', 'Carl', 'Aurich', 400), zeile('4', 'Berta', 'Norden', 200)],
	},
	rueckrufe: ['onSelectionChange', 'onSortChange'],
	anpassen: (p: Record<string, any>) => ({
		...p,
		headers: { horizontal: p.headers.horizontal.map((r: any[]) => r.map((c) => ({ ...c, compareFn: VERGLEICH[c.key] }))) },
		...(p.selection ? { selection: { ...p.selection, label: (z: any) => `${z.name} auswählen` } } : {}),
		...(p.pagination && typeof p.pagination === 'object' ? { pagination: { ...p.pagination, _on: { onChangePage: (_e: Event, n: number) => log('seite', n) } } } : {}),
	}),
};

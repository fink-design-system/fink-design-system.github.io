import { log } from '../../../stichprobe/ereignis';

export const pruef = {
	start: { label: 'Antrag', tabs: [{ _label: 'Angaben' }, { _label: 'Nachweise', _disabled: true }, { _label: 'Prüfen' }], inhalt: ['Ihre Angaben', 'Ihre Nachweise', 'Zusammenfassung'] },
	rueckrufe: ['onSelect', 'onCreate'],
	anpassen: (p: Record<string, any>) => ({ ...p, tabs: p.tabs.map((t: object) => ({ ...t, _on: { onSelect: (_e: Event, i: number) => log('reiterSelect', i) } })) }),
};

import { log } from '../../../stichprobe/ereignis';

export const pruef = {
	start: { label: 'Termin', value: '2026-09-15' },
	anpassen: (p: Record<string, any>) => ({ ...p, onFinkChange: (e: any) => log('finkChange', typeof e === 'string' ? e : e.detail) }),
};

import { log } from '../../../stichprobe/ereignis';

export const pruef = {
	start: { label: 'Städte', options: ['Berlin', 'Bremen', 'Dresden'] },
	anpassen: (p: Record<string, any>) => ({ ...p, onFinkChange: (e: any) => log('finkChange', Array.isArray(e) ? e : e.detail) }),
};

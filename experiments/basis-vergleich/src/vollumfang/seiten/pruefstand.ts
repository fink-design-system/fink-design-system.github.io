/** Prüfstand der Vollumfang-Seiten: Die Tests setzen Eigenschaften über window.setze und rufen Methoden über window.feld. Zählt nicht zum Aufwand. */
import { log } from '../../stichprobe/ereignis';

declare global {
	interface Window {
		setze: (p: Record<string, unknown>) => void;
		feld: unknown;
		/** Ziel des letzten Ereignisses je Rückruf. */
		ziele?: Record<string, EventTarget | null | undefined>;
	}
}

export type Props = Record<string, any>;
export const START: Props = { label: 'Vorname' };

/** Rückrufe protokollieren; ein Zusatzknopf bekommt seinen Klick vom Prüfstand. */
export function mitRueckrufen(p: Props): Props {
	const on = Object.fromEntries(['Focus', 'Blur', 'Click', 'KeyDown', 'Input', 'Change'].map((n) => [`on${n}`, (_e: Event, wert?: string) => log(n.toLowerCase(), wert ?? null)]));
	return { ...p, on, ...(p.smartButton ? { smartButton: { ...p.smartButton, _on: { onClick: () => log('zusatz', null) } } } : {}) };
}

export const DETAILS = { id: 'einzelheiten', text: 'Einzelheiten zum Feld' };

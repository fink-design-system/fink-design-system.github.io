/** Rahmenunabhängige Logik der Meldung (kol-alert 5.0.0). */
import type { Beschriftung } from '../input-text/logik';

export type Art = 'error' | 'info' | 'success' | 'warning' | 'default';
export interface Eigenschaften {
	alert?: boolean;
	hasCloser?: boolean;
	label?: Beschriftung;
	level?: number;
	on?: { onClose?: (e: Event) => void };
	type?: Art;
	variant?: 'msg' | 'card';
}

export const SCHLIESSEN = 'Benachrichtigung schließen';
export const ARTEN: Record<Art, [string, string]> = { error: ['Fehler', '⚠'], info: ['Hinweis', 'ℹ'], success: ['Erfolg', '✓'], warning: ['Warnung', '!'], default: ['Nachricht', 'ℹ'] };

/** Die Alarmrolle gilt 10 Sekunden; auf Geräten mit Fingerbedienung vibriert es. Liefert das Aufräumen. */
export function alarm(ende: () => void) {
	if (navigator.vibrate && navigator.userActivation?.hasBeenActive && matchMedia('(any-pointer: coarse)').matches) navigator.vibrate([100, 75, 100, 75, 100]);
	const uhr = setTimeout(ende, 10000);
	return () => clearTimeout(uhr);
}

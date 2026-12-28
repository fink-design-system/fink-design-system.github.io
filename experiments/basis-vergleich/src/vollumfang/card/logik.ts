/** Eigenschaften der Karte (kol-card 5.0.0). */
import type { Beschriftung } from '../input-text/logik';

export interface Eigenschaften {
	hasCloser?: boolean;
	href?: string;
	image?: { uri: string; alt: string };
	label: Beschriftung;
	level?: number;
	on?: { onClose?: (e: Event) => void; onFocus?: (e: Event) => void; onBlur?: (e: Event) => void };
	target?: string;
}

export const SCHLIESSEN = 'Schließen';

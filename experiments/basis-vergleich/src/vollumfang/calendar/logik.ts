/** Eigenschaften und Datumsrechnung des Kalenders (fink-calendar 0.10.1), alle Daten als JJJJ-MM-TT in UTC. */
export interface Eigenschaften {
	label: string;
	value?: string;
	min?: string;
	max?: string;
	disableWeekends?: boolean;
	markers?: string[];
	markerLabel?: string;
	onFinkChange?: (iso: string) => void;
}

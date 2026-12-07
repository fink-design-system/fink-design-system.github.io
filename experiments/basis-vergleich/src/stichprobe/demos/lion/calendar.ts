/** Anwendung von Kalender auf lion. Prüfstand, zählt nicht zum Aufwand. */
import { html, type TemplateResult } from 'lit';
import '../../calendar/lion';
import { KALENDER } from '../../calendar/vorgabe';
import { log } from '../../ereignis';

export function KalenderDemo(): TemplateResult {
	/** Lion rechnet mit lokalen Daten: die ISO-Angaben der Vorgabe und zurück. */
	const lokal = (iso: string) => {
		const [jahr, monat, tag] = iso.split('-').map(Number);
		return new Date(jahr, monat - 1, tag);
	};
	const iso = (tag: Date) => `${tag.getFullYear()}-${String(tag.getMonth() + 1).padStart(2, '0')}-${String(tag.getDate()).padStart(2, '0')}`;
	return html`<fink-lion-kalender
		.label=${KALENDER.label}
		.locale=${'de-DE'}
		.minDate=${lokal(KALENDER.min)}
		.maxDate=${lokal(KALENDER.max)}
		.selectedDate=${lokal(KALENDER.value)}
		.disableWeekends=${true}
		.markers=${KALENDER.markers}
		.markerLabel=${KALENDER.markerLabel}
		@user-selected-date-changed=${(event: Event) => log('datum', iso((event as CustomEvent<{ selectedDate: Date }>).detail.selectedDate))}
	></fink-lion-kalender>`;
}

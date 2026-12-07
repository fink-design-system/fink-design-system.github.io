import { css, html } from 'lit';
import { LionCalendar } from '@lion/ui/calendar.js';

const TAG_LANG = new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/** Wochenenden gelten als gesperrt, wie in der Vorgabe (_disableWeekends). */
const wochenende = (tag: Date) => tag.getDay() === 0 || tag.getDay() === 6;

/** Lokales Datum als Schlüssel (JJJJ-MM-TT), denn Lion rechnet mit lokalen Daten. */
const iso = (tag: Date) => `${tag.getFullYear()}-${String(tag.getMonth() + 1).padStart(2, '0')}-${String(tag.getDate()).padStart(2, '0')}`;

/**
 * Monatskalender auf Lion. Raster, Tastaturführung, Grenzen und Übersetzungen kommen von lion-calendar.
 * Drei Dinge bringt es nicht mit, die der Baustein ergänzt: der volle Name des Tages samt Erklärung der
 * Markierung (Lion nennt nur „16 März 2026 Montag“), die Auswahl am Gitter (aria-selected) und Pos1 und Ende.
 *
 * Neben den eigenen Eigenschaften gelten die von lion-calendar: minDate, maxDate, selectedDate (jeweils lokale
 * Daten) und locale. Eine Wahl meldet das Ereignis user-selected-date-changed (detail.selectedDate).
 */
export class FinkLionKalender extends LionCalendar {
	static get properties() {
		return { ...super.properties, label: String, markers: Array, markerLabel: String, disableWeekends: Boolean };
	}

	declare label: string;
	/** Markierte Tage (JJJJ-MM-TT). */
	declare markers: string[];
	/** Erklärung der Markierung, zum Beispiel „freie Termine“. */
	declare markerLabel: string;
	declare disableWeekends: boolean;

	/** Pos1 und Ende fehlen in Lion: Wochenanfang und -ende ergänzt der Baustein über die öffentliche Schnittstelle. */
	private readonly pos1Ende = (ereignis: KeyboardEvent) => {
		if (ereignis.key !== 'Home' && ereignis.key !== 'End') return;
		if (!(ereignis.composedPath()[0] as Element).classList?.contains('calendar__day-button')) return;
		ereignis.preventDefault();
		const fokus = this.focusedDate ?? this.centralDate;
		const ziel = new Date(fokus);
		const versatz = (fokus.getDay() - this.firstDayOfWeek + 7) % 7;
		ziel.setDate(fokus.getDate() + (ereignis.key === 'Home' ? -versatz : 6 - versatz));
		void this.focusDate(ziel);
	};

	constructor() {
		super();
		// In Deutschland beginnt die Woche am Montag; lion-calendar beginnt sonntags.
		this.firstDayOfWeek = 1;
		this.disableDates = (tag) => this.disableWeekends && wochenende(tag);
		this.addEventListener('keydown', this.pos1Ende);
	}

	/** Die Legende gehört unter das Raster; das Raster selbst rendert Lion. */
	override render() {
		return html`${super.render()}<p class="legende"><span class="punkt" aria-hidden="true"></span> ${this.markerLabel}</p>`;
	}

	override updated(changed: Map<string, unknown>) {
		super.updated(changed);
		this.shadowRoot?.querySelector('.calendar')?.setAttribute('aria-label', this.label);
		// Lion rendert sechs Wochen ab dem Wochenanfang der Woche mit dem Monatsanfang; der Tag eines Knopfes
		// ergibt sich aus seiner Position.
		const anfang = new Date(this.centralDate.getFullYear(), this.centralDate.getMonth(), 1);
		anfang.setDate(anfang.getDate() - ((anfang.getDay() - this.firstDayOfWeek + 7) % 7));
		const gewaehlt = this.selectedDate ? iso(this.selectedDate) : '';
		this.shadowRoot?.querySelectorAll('.calendar__day-button').forEach((knopf, index) => {
			const tag = new Date(anfang.getFullYear(), anfang.getMonth(), anfang.getDate() + index);
			const markiert = this.markers.includes(iso(tag));
			knopf.setAttribute('aria-label', `${TAG_LANG.format(tag)}${markiert ? `, ${this.markerLabel}` : ''}`);
			knopf.toggleAttribute('data-markiert', markiert);
			knopf.parentElement?.setAttribute('aria-selected', String(iso(tag) === gewaehlt));
		});
	}

	static get styles() {
		return [
			...super.styles,
			css`
				:host {
					display: block;
					width: min(21rem, 100%);
					font-family: var(--fink-font-family);
					color: var(--fink-color-text);
				}

				.calendar__navigation {
					padding: 0;
					margin-bottom: var(--fink-space-2);
				}

				.calendar__navigation__month,
				.calendar__navigation__year {
					align-items: center;
					justify-content: space-between;
					gap: var(--fink-space-2);
				}

				.calendar__navigation__year {
					margin-bottom: var(--fink-space-2);
				}

				.calendar__navigation-heading {
					flex: 1;
					margin: 0;
					font-size: 1.125rem;
					font-weight: var(--fink-font-weight-bold);
					text-align: center;
				}

				.calendar__previous-button,
				.calendar__next-button {
					min-width: 44px;
					min-height: 44px;
					padding: var(--fink-space-2);
					border: var(--fink-border-width) solid var(--fink-color-mute-variant);
					border-radius: var(--fink-radius-sm);
					background: var(--fink-color-light);
					color: var(--fink-color-text);
					font: inherit;
					cursor: pointer;
				}

				.calendar__previous-button:disabled,
				.calendar__next-button:disabled {
					opacity: 0.5;
					cursor: not-allowed;
				}

				.calendar__previous-button:focus-visible,
				.calendar__next-button:focus-visible {
					outline: 3px solid var(--fink-color-primary);
					outline-offset: 2px;
				}

				.calendar__grid {
					padding: 0;
				}

				.calendar__weekday-header {
					padding: var(--fink-space-1);
					color: var(--fink-color-subtle);
					font-size: var(--fink-type-scale-sm);
					font-weight: var(--fink-font-weight-medium);
				}

				.calendar__day-cell {
					padding: var(--fink-space-1) 0;
				}

				.calendar__day-button {
					position: relative;
					width: 2.5rem;
					height: 2.5rem;
					min-width: 0;
					min-height: 0;
					border: var(--fink-border-width) solid transparent;
					border-radius: var(--fink-radius-sm);
					background: transparent;
					color: inherit;
					font: inherit;
					cursor: pointer;
					user-select: none;
				}

				/* Lion setzt den Fokus als blauen Rand; der Baustein zeigt ihn nur für die Tastatur. */
				.calendar__day-button:focus {
					border-color: transparent;
					outline: none;
				}

				.calendar__day-button:focus-visible {
					outline: 3px solid var(--fink-color-primary);
					outline-offset: 2px;
				}

				.calendar__day-button[selected] {
					border-color: var(--fink-color-primary);
					background: var(--fink-color-primary);
					color: var(--fink-color-light);
					font-weight: var(--fink-font-weight-bold);
				}

				/* Lion färbt Tage außerhalb des Monats zu blass grau. */
				.calendar__day-button[previous-month],
				.calendar__day-button[next-month] {
					color: var(--fink-color-subtle);
				}

				.calendar__day-button[aria-disabled='true'] {
					background: transparent;
					color: var(--fink-color-subtle);
					text-decoration: line-through;
					cursor: not-allowed;
				}

				.calendar__day-button[data-markiert]::after {
					content: '';
					position: absolute;
					bottom: 0.1rem;
					left: 50%;
					width: var(--fink-space-2);
					height: var(--fink-space-2);
					margin-left: calc(var(--fink-space-2) / -2);
					border-radius: 50%;
					background: var(--fink-color-primary);
				}

				.legende {
					display: flex;
					align-items: center;
					gap: var(--fink-space-2);
					margin: var(--fink-space-3) 0 0;
					color: var(--fink-color-subtle);
					font-size: var(--fink-type-scale-sm);
				}

				.punkt {
					width: var(--fink-space-2);
					height: var(--fink-space-2);
					border-radius: 50%;
					background: var(--fink-color-primary);
				}

				@media (forced-colors: active) {
					.calendar__previous-button,
					.calendar__next-button,
					.calendar__day-button {
						border-color: CanvasText;
					}

					.calendar__previous-button:focus-visible,
					.calendar__next-button:focus-visible,
					.calendar__day-button:focus-visible {
						outline-color: Highlight;
					}

					.calendar__day-button[data-markiert]::after,
					.punkt {
						background: Highlight;
					}
				}
			`,
		];
	}
}

customElements.define('fink-lion-kalender', FinkLionKalender);

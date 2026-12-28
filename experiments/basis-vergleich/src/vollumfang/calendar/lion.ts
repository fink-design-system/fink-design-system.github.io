import { css, html, nothing } from 'lit';
import { LionCalendar } from '@lion/ui/calendar.js';
import type { Eigenschaften } from './logik';

const TAG_LANG = new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/** Wochenenden gelten als gesperrt, wie in der Vorgabe (_disableWeekends). */
const wochenende = (tag: Date) => tag.getDay() === 0 || tag.getDay() === 6;

const datum = (s: string) => new Date(`${s}T00:00:00`);

/** Lokales Datum als Schlüssel (JJJJ-MM-TT), denn Lion rechnet mit lokalen Daten. */
const iso = (tag: Date) => `${tag.getFullYear()}-${String(tag.getMonth() + 1).padStart(2, '0')}-${String(tag.getDate()).padStart(2, '0')}`;

/**
 * Monatskalender auf lion-calendar. Ergänzt: voller Tagesname samt Markierung, aria-selected, Pos1 und Ende,
 * Legende und die Umrechnung der Eigenschaften.
 */
export class FinkLionKalenderVoll extends LionCalendar {
	static get properties() {
		return { ...super.properties, p: { attribute: false } };
	}

	declare p: Eigenschaften;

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

	/** Umschalt mit Bild auf/ab springt ein Jahr; lion-calendar erwartet dafür Alt. */
	private readonly jahresSprung = (e: KeyboardEvent) => {
		if (!e.shiftKey || (e.key !== 'PageUp' && e.key !== 'PageDown')) return;
		e.preventDefault();
		e.stopPropagation();
		const ziel = new Date(this.focusedDate ?? this.centralDate);
		ziel.setFullYear(ziel.getFullYear() + (e.key === 'PageUp' ? -1 : 1));
		void this.focusDate(ziel);
	};

	constructor() {
		super();
		// In Deutschland beginnt die Woche am Montag; lion-calendar beginnt sonntags.
		this.firstDayOfWeek = 1;
		this.p = { label: '' };
		this.disableDates = (tag) => !!this.p.disableWeekends && wochenende(tag);
		this.addEventListener('user-selected-date-changed', (e: Event) => {
			const tag = (e as CustomEvent).detail.selectedDate as Date | null;
			if (tag) this.p.onFinkChange?.(iso(tag));
		});
		this.addEventListener('keydown', this.pos1Ende);
		this.addEventListener('keydown', this.jahresSprung, { capture: true });
		// lion-calendar wertet beim Loslassen aus: dort nur abfangen.
		this.addEventListener('keyup', (e) => e.shiftKey && (e.key === 'PageUp' || e.key === 'PageDown') && e.stopPropagation(), { capture: true });
	}

	/** Die Legende gehört unter das Raster; das Raster selbst rendert Lion. */
	override render() {
		return html`${super.render()}${this.p.markerLabel && this.p.markers?.length ? html`<p class="legende"><span class="punkt" aria-hidden="true"></span> ${this.p.markerLabel}</p>` : nothing}`;
	}

	override willUpdate(changed: Map<string, unknown>) {
		super.willUpdate?.(changed);
		if (!changed.has('p')) return;
		const { value, min, max } = this.p;
		this.minDate = min ? datum(min) : new Date(0);
		this.maxDate = max ? datum(max) : new Date(8640000000000000);
		this.selectedDate = value ? datum(value) : undefined;
		this.centralDate = value ? datum(value) : new Date();
	}

	override updated(changed: Map<string, unknown>) {
		super.updated(changed);
		this.shadowRoot?.querySelector('.calendar')?.setAttribute('aria-label', this.p.label);
		// Lion rendert sechs Wochen ab dem Wochenanfang der Woche mit dem Monatsanfang; der Tag eines Knopfes
		// ergibt sich aus seiner Position.
		const anfang = new Date(this.centralDate.getFullYear(), this.centralDate.getMonth(), 1);
		anfang.setDate(anfang.getDate() - ((anfang.getDay() - this.firstDayOfWeek + 7) % 7));
		const gewaehlt = this.selectedDate ? iso(this.selectedDate) : '';
		this.shadowRoot?.querySelectorAll('.calendar__day-button').forEach((knopf, index) => {
			const tag = new Date(anfang.getFullYear(), anfang.getMonth(), anfang.getDate() + index);
			const markiert = !!this.p.markers?.includes(iso(tag));
			knopf.setAttribute('aria-label', `${TAG_LANG.format(tag)}${markiert ? `, ${this.p.markerLabel}` : ''}`);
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

customElements.define('fink-lion-calendar', FinkLionKalenderVoll);

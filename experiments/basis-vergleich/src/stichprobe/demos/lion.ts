/**
 * Anwendungen der fünf Stichproben-Komponenten auf Lion: Vorlagen mit Verdrahtung, dieselbe Logik wie auf den
 * anderen Basen. Prüfstand, zählt nicht zum Aufwand; die Nachbauten liegen in src/stichprobe/<Komponente>/lion.ts.
 */
import { html, type TemplateResult } from 'lit';
import '../input-text/lion';
import '../dialog/lion';
import '../tabs/lion';
import '../table-stateful/lion';
import '../calendar/lion';
import { FELD } from '../input-text/vorgabe';
import { DIALOG } from '../dialog/vorgabe';
import { REITER } from '../tabs/vorgabe';
import { TABELLE, vergleiche } from '../table-stateful/vorgabe';
import { KALENDER } from '../calendar/vorgabe';
import { log } from '../ereignis';

type Feld = HTMLElement & { modelValue?: string; msg?: unknown };

export function PflichtfeldDemo(): TemplateResult {
	/** Fehler nach dem Verlassen eines leeren Feldes; die Logik führt die Anwendung. */
	const meldung = (feld: Feld, beruehrt: boolean) => (beruehrt && !String(feld.modelValue ?? '').trim() ? { type: 'error', description: FELD.pflicht } : undefined);
	const zustand = { beruehrt: false, letzt: '' };
	return html`<fink-lion-pflichtfeld
		.label=${FELD.label}
		.hint=${FELD.hint}
		.placeholder=${FELD.placeholder}
		@model-value-changed=${(event: Event) => {
			const feld = event.currentTarget as Feld;
			if ((event as CustomEvent).detail?.initialize) return;
			// Lion meldet den Ausgangswert bei der Anmeldung am Formular noch einmal; nur Änderungen interessieren.
			const wert = String(feld.modelValue ?? '');
			if (wert === zustand.letzt) return;
			zustand.letzt = wert;
			log('wert', wert);
			feld.msg = meldung(feld, zustand.beruehrt);
		}}
		@fink-blur=${(event: Event) => {
			zustand.beruehrt = true;
			(event.currentTarget as Feld).msg = meldung(event.currentTarget as Feld, zustand.beruehrt);
		}}
	></fink-lion-pflichtfeld>`;
}

export function DialogDemo(): TemplateResult {
	/** Lion schließt über die Eigenschaft opened (ein hide() gibt es nicht). */
	const schliessen = (event: Event) => {
		const dialog = (event.currentTarget as HTMLElement).closest('fink-lion-dialog') as (HTMLElement & { opened: boolean }) | null;
		if (dialog) dialog.opened = false;
	};
	return html`<fink-lion-dialog .label=${DIALOG.titel} @fink-geschlossen=${() => log('dialog', 'geschlossen')}>
		<button slot="invoker" class="pruef-button" type="button">${DIALOG.oeffnen}</button>
		<div slot="content">
			<p>${DIALOG.text}</p>
			<div class="pruef-aktionen">
				<button type="button" class="pruef-button" @click=${schliessen}>${DIALOG.abbrechen}</button>
				<button
					type="button"
					class="pruef-button pruef-button--gefahr"
					@click=${(event: Event) => {
						log('dialog', 'zurückgezogen');
						schliessen(event);
					}}
				>
					${DIALOG.bestaetigen}
				</button>
			</div>
		</div>
	</fink-lion-dialog>`;
}

export function TabsDemo(): TemplateResult {
	return html`<fink-lion-tabs .label=${REITER.label} .tabs=${REITER.reiter} @select=${(event: Event) => log('tab', (event as CustomEvent).detail)}>
		${REITER.inhalte.map((text, index) => html`<div slot="panel-${index}">${text}</div>`)}
	</fink-lion-tabs>`;
}

export function TabelleDemo(): TemplateResult {
	return html`<fink-lion-tabelle
		.label=${TABELLE.label}
		.spalten=${TABELLE.spalten.map((spalte) => ({ ...spalte, vergleiche: vergleiche[spalte.key] }))}
		.zeilen=${TABELLE.zeilen}
		@sort=${(event: Event) => log('sort', (event as CustomEvent).detail)}
	></fink-lion-tabelle>`;
}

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

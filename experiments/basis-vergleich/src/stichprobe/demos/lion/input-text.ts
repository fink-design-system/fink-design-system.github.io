/** Anwendung von Pflichtfeld auf lion. Prüfstand, zählt nicht zum Aufwand. */
import { html, type TemplateResult } from 'lit';
import '../../input-text/lion';
import { FELD } from '../../input-text/vorgabe';
import { log } from '../../ereignis';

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

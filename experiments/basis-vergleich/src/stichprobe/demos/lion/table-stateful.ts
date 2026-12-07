/** Anwendung von Tabelle auf lion. Prüfstand, zählt nicht zum Aufwand. */
import { html, type TemplateResult } from 'lit';
import '../../table-stateful/lion';
import { TABELLE, vergleiche } from '../../table-stateful/vorgabe';
import { log } from '../../ereignis';

export function TabelleDemo(): TemplateResult {
	return html`<fink-lion-tabelle
		.label=${TABELLE.label}
		.spalten=${TABELLE.spalten.map((spalte) => ({ ...spalte, vergleiche: vergleiche[spalte.key] }))}
		.zeilen=${TABELLE.zeilen}
		@sort=${(event: Event) => log('sort', (event as CustomEvent).detail)}
	></fink-lion-tabelle>`;
}

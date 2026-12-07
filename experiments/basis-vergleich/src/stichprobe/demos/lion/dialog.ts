/** Anwendung von Dialog auf lion. Prüfstand, zählt nicht zum Aufwand. */
import { html, type TemplateResult } from 'lit';
import '../../dialog/lion';
import { DIALOG } from '../../dialog/vorgabe';
import { log } from '../../ereignis';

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

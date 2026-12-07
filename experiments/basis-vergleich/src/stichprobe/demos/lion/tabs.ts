/** Anwendung von Tabs auf lion. Prüfstand, zählt nicht zum Aufwand. */
import { html, type TemplateResult } from 'lit';
import '../../tabs/lion';
import { REITER } from '../../tabs/vorgabe';
import { log } from '../../ereignis';

export function TabsDemo(): TemplateResult {
	return html`<fink-lion-tabs .label=${REITER.label} .tabs=${REITER.reiter} @select=${(event: Event) => log('tab', (event as CustomEvent).detail)}>
		${REITER.inhalte.map((text, index) => html`<div slot="panel-${index}">${text}</div>`)}
	</fink-lion-tabs>`;
}

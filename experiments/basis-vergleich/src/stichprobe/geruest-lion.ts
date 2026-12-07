/**
 * Rahmen der Lion-Seiten der Stichprobe. Prüfstand, zählt nicht zum Aufwand; die Nachbauten liegen in
 * src/stichprobe/<Komponente>/lion.ts.
 */
import { html, render, type TemplateResult } from 'lit';
import '@fink-ui/components/dist/fink/tokens.css';
import '../shared/page.css';

export function lionSeite(titel: string, bereich: string, inhalt: TemplateResult) {
	render(
		bereich
			? html`<main>
					<h1>${titel}</h1>
					<section aria-labelledby="h-c">
						<h2 id="h-c">${bereich}</h2>
						${inhalt}
					</section>
					<div id="event-log" aria-hidden="true"></div>
				</main>`
			: html`<main>
					<h1>${titel}</h1>
					${inhalt}
					<div id="event-log" aria-hidden="true"></div>
				</main>`,
		document.getElementById('app')!,
	);
}

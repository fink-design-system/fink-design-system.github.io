/** Rahmen der Base-UI-Seiten der Stichprobe. Prüfstand, zählt nicht zum Aufwand. */
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fink-ui/components/dist/fink/tokens.css';
import '../shared/page.css';

export function baseUiSeite(titel: string, bereich: string, inhalt: ReactNode) {
	createRoot(document.getElementById('app')!).render(
		<main>
			<h1>{titel}</h1>
			{bereich ? (
				<section aria-labelledby="h-c">
					<h2 id="h-c">{bereich}</h2>
					{inhalt}
				</section>
			) : (
				inhalt
			)}
			<div id="event-log" aria-hidden="true"></div>
		</main>,
	);
}

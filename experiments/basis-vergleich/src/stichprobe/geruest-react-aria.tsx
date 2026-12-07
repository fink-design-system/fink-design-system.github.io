/**
 * Rahmen der React-Aria-Seiten der Stichprobe. Prüfstand, zählt nicht zum Aufwand; die Nachbauten liegen
 * in src/stichprobe/<Komponente>/react-aria.tsx.
 */
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { I18nProvider } from 'react-aria-components';
import '@fink-ui/components/dist/fink/tokens.css';
import '../shared/page.css';

export function reactAriaSeite(titel: string, bereich: string, inhalt: ReactNode) {
	createRoot(document.getElementById('app')!).render(
		<I18nProvider locale="de-DE">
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
			</main>
		</I18nProvider>,
	);
}

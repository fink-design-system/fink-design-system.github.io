/**
 * Rahmen der Fink-Seiten der Stichprobe: die unveränderten npm-Pakete @fink-ui/react und
 * @fink-ui/components 0.9.2 (KoliBri 5.0.0-rc.0) mit @fink-ui/theme-default 0.9.2. Prüfstand, zählt nicht zum Aufwand.
 */
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { FinkProvider } from '@fink-ui/react';
import '@fink-ui/react/fink.css';
import '@fink-ui/theme-default/fink.css';
import '@fink-ui/theme-default/auto'; // meldet das Fink-Theme an (die Bibliothek bringt keins mit)
import '../shared/fink-tokens.css';
import '../shared/page.css';

export function finkSeite(titel: string, bereich: string, inhalt: ReactNode) {
	createRoot(document.getElementById('app')!).render(
		<FinkProvider defaultColorScheme="light" defaultLanguage="de" reloadOnLanguageChange={false}>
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
		</FinkProvider>,
	);
}

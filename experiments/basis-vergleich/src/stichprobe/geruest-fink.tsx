/**
 * Rahmen der Fink-Seiten der Stichprobe: die unveränderten npm-Pakete @fink-ui/react und
 * @fink-ui/components 0.1.12 (KoliBri 5.0.0-beta.7). Prüfstand, zählt nicht zum Aufwand.
 */
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { FinkProvider } from '@fink-ui/react';
import '@fink-ui/components/dist/fink/fonts.css';
import '@fink-ui/components/dist/fink/tokens.css';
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

/**
 * Variante ohne Lazy-Loader: Der React-Adapter bringt die Komponenten über den Custom-Elements-Build selbst mit;
 * register erhält nur das Theme. Sonst wie ein-theme/: KoliBri pur mit genau einem Theme (Jury-Runde 1, Nachmessung): @public-ui/components 5.0.0-beta.7 plus das
 * separate Paket @public-ui/theme-default — kein Fink-Paket, keine mitgebündelten Zusatz-Themes. Dieselben
 * Fink-Tokens und derselbe Seitenrahmen wie bei den Headless-Seiten. Prüfstand, zählt nicht zum Aufwand.
 */
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { register } from '@public-ui/components';
import { DEFAULT } from '@public-ui/theme-default';
import '@fink-ui/components/dist/fink/tokens.css';
import '../shared/page.css';

export async function kolibriSeite(titel: string, bereich: string, inhalt: ReactNode) {
	await register(DEFAULT, [], { translation: { name: 'de' } });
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
		</main>,
	);
}

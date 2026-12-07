/**
 * Messseite ohne Badge: nur fink-file-upload. Zeigt, was eine Fink-Seite lädt, auf der kein Badge vorkommt.
 * Prüfstand, zählt nicht zum Aufwand.
 */
import '@fink-ui/components/dist/fink/fonts.css';
import '@fink-ui/components/dist/fink/tokens.css';
import '../shared/page.css';
import { createRoot } from 'react-dom/client';
import { FinkFileUpload, FinkProvider } from '@fink-ui/react';
import { FILE } from '../shared/config';

createRoot(document.getElementById('app')!).render(
	<FinkProvider defaultColorScheme="light" defaultLanguage="de" reloadOnLanguageChange={false}>
		<main>
			<h1>Variante: Fink, Seite ohne Badge</h1>
			<section aria-labelledby="h-file">
				<h2 id="h-file">Dateien hochladen</h2>
				<FinkFileUpload _label={FILE.label} _hint={FILE.hint} _accept={FILE.accept} _maxSize={FILE.maxSize} _multiple={FILE.multiple} />
			</section>
		</main>
	</FinkProvider>,
);

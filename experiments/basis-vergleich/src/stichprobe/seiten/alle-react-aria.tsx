import { PflichtfeldDemo, DialogDemo, TabsDemo, TabelleDemo, KalenderDemo } from '../demos/react-aria';
import { reactAriaSeite } from '../geruest-react-aria';

/** Alle fünf Komponenten der Stichprobe auf einer Seite: misst, was eine Seite lädt, die alles zeigt. */
reactAriaSeite(
	'Alle Komponenten',
	'',
	<>
		<section aria-labelledby="alle-pflichtfeld">
			<h2 id="alle-pflichtfeld">Pflichtfeld</h2>
			<PflichtfeldDemo />
		</section>
		<section aria-labelledby="alle-modaler-dialog">
			<h2 id="alle-modaler-dialog">Modaler Dialog</h2>
			<DialogDemo />
		</section>
		<section aria-labelledby="alle-tabs">
			<h2 id="alle-tabs">Tabs</h2>
			<TabsDemo />
		</section>
		<section aria-labelledby="alle-sortierbare-tabelle">
			<h2 id="alle-sortierbare-tabelle">Sortierbare Tabelle</h2>
			<TabelleDemo />
		</section>
		<section aria-labelledby="alle-monatskalender">
			<h2 id="alle-monatskalender">Monatskalender</h2>
			<KalenderDemo />
		</section>
	</>,
);

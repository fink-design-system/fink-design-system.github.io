import { PflichtfeldDemo } from '../demos/fink/input-text';
import { DialogDemo } from '../demos/fink/dialog';
import { TabsDemo } from '../demos/fink/tabs';
import { TabelleDemo } from '../demos/fink/table-stateful';
import { finkSeite } from '../geruest-fink';

/** Die vier Komponenten, die alle Basen und KoliBri pur haben (ohne Kalender) auf einer Seite: misst, was eine Seite lädt, die alles zeigt. */
finkSeite(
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
	</>,
);

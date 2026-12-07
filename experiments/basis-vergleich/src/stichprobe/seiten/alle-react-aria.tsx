import { PflichtfeldDemo } from '../demos/react-aria/input-text';
import { DialogDemo } from '../demos/react-aria/dialog';
import { TabsDemo } from '../demos/react-aria/tabs';
import { TabelleDemo } from '../demos/react-aria/table-stateful';
import { reactAriaSeite } from '../geruest-react-aria';

/** Die vier Komponenten, die alle Basen und KoliBri pur haben (ohne Kalender) auf einer Seite: misst, was eine Seite lädt, die alles zeigt. */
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
	</>,
);

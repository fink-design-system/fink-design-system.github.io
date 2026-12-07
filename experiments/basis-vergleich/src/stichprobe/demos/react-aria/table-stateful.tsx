/** Anwendung von Tabelle auf react-aria. Prüfstand, zählt nicht zum Aufwand. */
import { SortierbareTabelle } from '../../table-stateful/react-aria';
import '../../table-stateful/react-aria.css';
import { TABELLE, vergleiche } from '../../table-stateful/vorgabe';
import { log } from '../../ereignis';

export function TabelleDemo() {
	return (
		<SortierbareTabelle
			label={TABELLE.label}
			spalten={TABELLE.spalten.map((spalte) => ({ ...spalte, vergleiche: vergleiche[spalte.key] }))}
			zeilen={TABELLE.zeilen}
			onSortChange={(sortierung) => log('sort', sortierung)}
		/>
	);
}

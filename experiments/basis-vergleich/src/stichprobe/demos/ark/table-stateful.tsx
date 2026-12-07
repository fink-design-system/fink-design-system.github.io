/** Anwendung von Tabelle auf ark. Prüfstand, zählt nicht zum Aufwand. */
import { SortierbareTabelle } from '../../table-stateful/ark';
import '../../table-stateful/ark.css';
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

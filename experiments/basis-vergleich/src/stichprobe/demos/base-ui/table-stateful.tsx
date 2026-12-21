/** Anwendung von Tabelle auf base-ui. Prüfstand, zählt nicht zum Aufwand. */
import { SortierbareTabelle } from '../../table-stateful/base-ui';
import '../../table-stateful/base-ui.css';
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

/** Base UI 1.10.0 liefert keinen Kalender (keine Datumswahl): hier steht nur der Hinweis. */

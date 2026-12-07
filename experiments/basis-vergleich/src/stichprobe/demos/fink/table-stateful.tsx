/** Anwendung von Tabelle auf fink. Prüfstand, zählt nicht zum Aufwand. */
import { FinkTableStateful } from '@fink-ui/react';
import { TABELLE, vergleiche } from '../../table-stateful/vorgabe';
import { log } from '../../ereignis';

export function TabelleDemo() {
	return (
		<FinkTableStateful
			_label={TABELLE.label}
			_data={TABELLE.zeilen}
			_headers={{ horizontal: [TABELLE.spalten.map((spalte) => ({ key: spalte.key, label: spalte.label, compareFn: vergleiche[spalte.key], sortDirection: 'NOS', textAlign: spalte.textAlign }))] }}
			_on={{ onSortChange: (_e, payload) => log('sort', payload) }}
		/>
	);
}

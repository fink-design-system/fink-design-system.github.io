/** Anwendung von Tabelle auf KoliBri pur mit React-Adapter. Prüfstand. */
import { KolTableStateful } from '@public-ui/react-v19';
import { TABELLE, vergleiche } from '../../stichprobe/table-stateful/vorgabe';

export function TabelleDemo() {
	return (
		<KolTableStateful
			_label={TABELLE.label}
			_data={TABELLE.zeilen}
			_headers={{ horizontal: [TABELLE.spalten.map((spalte) => ({ key: spalte.key, label: spalte.label, compareFn: vergleiche[spalte.key as keyof typeof vergleiche], sortDirection: 'NOS', textAlign: spalte.textAlign as 'left' | 'right' | undefined }))] }}
		/>
	);
}

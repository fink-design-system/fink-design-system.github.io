/** Tabelle: Die Basis hat keinen Tabellen-Baustein; Blätterung und Dialog kommen von ihr, die Tabelle ist eigen. */
import { Baustein as Dialog } from '../dialog/base-ui';
import { Baustein as Blaettern } from '../pagination/base-ui';
import { Rahmen, Tabelle, useTabelle, type TabelleProps } from './react';

export function Baustein(p: TabelleProps) {
	const c = useTabelle(p);
	return (
		<Rahmen c={c} Dialog={Dialog} Blaettern={Blaettern}>
			<Tabelle c={c} />
		</Rahmen>
	);
}

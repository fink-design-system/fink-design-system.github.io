import { Cell, Column, Row, Table, TableBody, TableHeader } from 'react-aria-components';
import { useState } from 'react';

export type Zeile = Record<string, string | number>;

export interface Spalte {
	key: string;
	label: string;
	/** Ordnung der Spalte (aufsteigend); die Anwendung liefert sie, der Baustein sortiert. */
	vergleiche: (a: Zeile, b: Zeile) => number;
	textAlign?: 'left' | 'right';
}

type Richtung = 'none' | 'asc' | 'desc';

export interface SortierbareTabelleProps {
	label: string;
	spalten: Spalte[];
	zeilen: Zeile[];
	onSortChange?: (sortierung: { key: string; richtung: Richtung }) => void;
}

const WEITER: Record<Richtung, Richtung> = { none: 'asc', asc: 'desc', desc: 'none' };

/** Sortierbare Tabelle auf React Aria: Table mit sortierbaren Spalten; der Zyklus der Vorgabe ist aufsteigend, absteigend, unsortiert. */
export function SortierbareTabelle({ label, spalten, zeilen, onSortChange }: SortierbareTabelleProps) {
	const [sortierung, setSortierung] = useState<{ key: string; richtung: Richtung }>({ key: '', richtung: 'none' });

	const sortiere = (key: string) => {
		const neu = { key, richtung: sortierung.key === key ? WEITER[sortierung.richtung] : 'asc' };
		setSortierung(neu);
		onSortChange?.(neu);
	};

	const spalte = spalten.find((s) => s.key === sortierung.key);
	const reihenfolge = zeilen.map((zeile, index) => ({ zeile, index }));
	if (spalte && sortierung.richtung !== 'none') {
		reihenfolge.sort((a, b) => (sortierung.richtung === 'asc' ? spalte.vergleiche(a.zeile, b.zeile) : spalte.vergleiche(b.zeile, a.zeile)));
	}

	return (
		<Table
			className="sp-table"
			aria-label={label}
			sortDescriptor={sortierung.richtung === 'none' ? undefined : { column: sortierung.key, direction: sortierung.richtung === 'asc' ? 'ascending' : 'descending' }}
			onSortChange={(descriptor) => sortiere(String(descriptor.column))}
		>
			<TableHeader>
				{spalten.map((spalte, index) => (
					<Column key={spalte.key} id={spalte.key} allowsSorting isRowHeader={index === 0} className={spalte.textAlign === 'right' ? 'rechts' : undefined}>
						{spalte.label}
					</Column>
				))}
			</TableHeader>
			<TableBody items={reihenfolge}>
				{({ zeile, index }) => (
					<Row id={index}>
						{spalten.map((spalte) => (
							<Cell key={spalte.key} className={spalte.textAlign === 'right' ? 'rechts' : undefined}>
								{zeile[spalte.key]}
							</Cell>
						))}
					</Row>
				)}
			</TableBody>
		</Table>
	);
}

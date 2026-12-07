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
const ARIA: Record<Richtung, string> = { none: 'none', asc: 'ascending', desc: 'descending' };

/** Sortierbare Tabelle auf Base UI: Base UI liefert keine Tabelle, das Raster mit Sortierknöpfen, aria-sort und dem Zyklus der Vorgabe ist vollständig selbst gebaut. */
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
		// Der Rollbereich entspricht dem von KoliBri: bei 320 Pixeln scrollt die Tabelle in ihm, nicht die Seite.
		<div className="sp-scroll">
			<table className="sp-table" aria-label={label}>
				<thead>
					<tr>
						{spalten.map((spalte) => (
							<th
								key={spalte.key}
								scope="col"
								aria-sort={ARIA[sortierung.key === spalte.key ? sortierung.richtung : 'none']}
								className={spalte.textAlign === 'right' ? 'rechts' : undefined}
							>
								<button type="button" onClick={() => sortiere(spalte.key)}>
									{spalte.label}
								</button>
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{reihenfolge.map(({ zeile, index }) => (
						<tr key={index}>
							{spalten.map((spalte) => (
								<td key={spalte.key} className={spalte.textAlign === 'right' ? 'rechts' : undefined}>
									{zeile[spalte.key]}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

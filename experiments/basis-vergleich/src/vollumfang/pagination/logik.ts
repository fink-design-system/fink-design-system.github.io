/** Rahmenunabhängige Logik der Seitenblätterung (kol-pagination 5.0.0). */
import type { Ausrichtung } from '../input-text/logik';

export interface Eigenschaften {
	boundaryCount?: number;
	hasButtons?: boolean | Partial<Record<Richtung, boolean>>;
	label?: string;
	max: number;
	on?: { onClick?: (e: Event, seite: number) => void; onChangePage?: (e: Event, seite: number) => void; onChangePageSize?: (e: Event, groesse: number) => void };
	page: number;
	pageSize?: number;
	pageSizeOptions?: number[];
	siblingCount?: number;
	tooltipAlign?: Ausrichtung;
}
export type Richtung = 'first' | 'previous' | 'next' | 'last';

export const TEXTE = { label: 'Paginierung', seite: 'Seite', jeSeite: 'Einträge pro Seite' };
export const KNOEPFE: Record<Richtung, [string, string]> = { first: ['Direkt zur ersten Seite', '«'], previous: ['Eine Seite zurück', '‹'], next: ['Eine Seite weiter', '›'], last: ['Direkt zur letzten Seite', '»'] };
export const zahl = (n: number) => new Intl.NumberFormat('de-DE').format(n);

/** Aufgelöster Stand: erlaubte Seitengröße, Seite innerhalb der Grenzen, sichtbarer Bereich. */
export function stand(p: Eigenschaften, gewaehlt?: number) {
	const optionen = p.pageSizeOptions ?? [];
	const wunsch = gewaehlt ?? p.pageSize ?? 1;
	const groesse = optionen.length && !optionen.includes(wunsch) ? optionen[0] : wunsch;
	const anzahl = Math.max(1, Math.ceil(p.max / groesse));
	const seite = Math.min(anzahl, Math.max(1, p.page));
	const bereich = `Einträge ${zahl(Math.max(0, (seite - 1) * groesse + 1))} bis ${zahl(Math.min(p.max, seite * groesse))} von ${zahl(p.max)}`;
	return { optionen, groesse, anzahl, seite, bereich };
}

export const sichtbar = (p: Eigenschaften, r: Richtung) => (typeof p.hasButtons === 'object' ? (p.hasButtons[r] ?? true) : (p.hasButtons ?? true));

export const ziel = (r: Richtung, seite: number, anzahl: number) => ({ first: 1, previous: seite - 1, next: seite + 1, last: anzahl })[r];

/** Seitenzahlen mit Lücken: Ränder (boundaryCount) und Nachbarn der aktuellen Seite (siblingCount). */
export function eintraege(seite: number, anzahl: number, rand = 1, nachbarn = 1) {
	const liste: (number | 'luecke')[] = [];
	for (let n = 1; n <= anzahl; n++) {
		if (n <= rand || n > anzahl - rand || Math.abs(n - seite) <= nachbarn) liste.push(n);
		else if (typeof liste.at(-1) === 'number') liste.push('luecke');
	}
	return liste;
}

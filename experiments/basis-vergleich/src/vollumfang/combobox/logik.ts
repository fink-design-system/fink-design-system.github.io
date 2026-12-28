/** Rahmenunabhängige Logik der Combobox (kol-combobox 5.0.0); Feld, Meldungen und Beschriftung kommen aus dem Textfeld. */
import type { Eigenschaften as Feld } from '../input-text/logik';

export type Eigenschaften = Omit<Feld, 'suggestions'> & { suggestions: string[]; hasClearButton?: boolean };

export const TEXTE = { zeigen: 'Vorschläge anzeigen', entfernen: 'Auswahl entfernen' };

/** Vorschläge zur getippten Anfrage; passt nur noch der getippte Wert selbst, schließt die Liste. */
export function filtern(vorschlaege: string[], anfrage: string) {
	const q = anfrage.trim().toLowerCase();
	if (!q) return vorschlaege;
	const treffer = vorschlaege.filter((v) => v.toLowerCase().includes(q));
	return treffer.length === 1 && treffer[0] === anfrage ? [] : treffer;
}

/** Zerlegt einen Vorschlag an der Fundstelle, die hervorgehoben wird. */
export function fundstelle(vorschlag: string, anfrage: string): [string, string, string] {
	const i = anfrage ? vorschlag.toLowerCase().indexOf(anfrage.toLowerCase()) : -1;
	return i < 0 ? [vorschlag, '', ''] : [vorschlag.slice(0, i), vorschlag.slice(i, i + anfrage.length), vorschlag.slice(i + anfrage.length)];
}

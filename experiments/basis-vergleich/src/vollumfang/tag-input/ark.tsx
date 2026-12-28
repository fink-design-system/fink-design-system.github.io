/** Tag-Eingabe: Textfeld der Basis und eine eigene Tag-Liste, da die Tag-Bausteine der Basis an ihr eigenes Eingabefeld gebunden sind. */
import { Textfeld } from '../input-text/ark';
import type { Eigenschaften } from './logik';
import { TagEingabe } from './react';

export const Baustein = (p: Eigenschaften) => <TagEingabe {...p} Textfeld={Textfeld} />;

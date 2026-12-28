/** Von den React-Basen geteilt: Textfeld-Zustand, Anfrage, Auswahl und Leeren. */
import { useState } from 'react';
import { TEXTE, filtern, fundstelle, type Eigenschaften } from './logik';
import { useTextfeld, type TextfeldProps, type Tipp } from '../input-text/teile';
import { Knopf } from '../basis/knopf';
import '../basis/basis.css';
import './stil.css';

export type ComboboxProps = Omit<TextfeldProps, 'suggestions'> & Pick<Eigenschaften, 'suggestions' | 'hasClearButton'>;

export function useCombobox({ suggestions, hasClearButton, ...p }: ComboboxProps) {
	const z = useTextfeld(p);
	const [anfrage, setAnfrage] = useState('');
	const synthetisch = () => {
		const ev = new Event('input');
		Object.defineProperty(ev, 'target', { value: z.feld.current });
		return ev;
	};
	const tippe = (wert: string) => {
		setAnfrage(wert);
		z.eingabe(synthetisch(), wert);
	};
	const waehle = (wert: string) => {
		const ev = synthetisch();
		setAnfrage('');
		z.eingabe(ev, wert);
		p.on?.onChange?.(ev, wert);
	};
	const { value, onChange, list, ...attribute } = z.attribute;
	return {
		p,
		z,
		attribute,
		anfrage,
		tippe,
		waehle,
		liste: p.disabled ? [] : filtern(suggestions, anfrage),
		leerbar: (hasClearButton ?? true) && !!z.wert && !p.disabled,
	};
}

export const Leeren = ({ c, Tipp }: { c: ReturnType<typeof useCombobox>; Tipp: Tipp }) =>
	c.leerbar ? (
		<Knopf
			Tipp={Tipp}
			text={TEXTE.entfernen}
			zeichen="✕"
			onClick={() => {
				c.waehle('');
				c.z.feld.current?.focus();
			}}
		/>
	) : null;

export function Vorschlag({ text, anfrage }: { text: string; anfrage: string }) {
	const [vor, treffer, nach] = fundstelle(text, anfrage);
	return (
		<span>
			{vor}
			{treffer && <mark>{treffer}</mark>}
			{nach}
		</span>
	);
}

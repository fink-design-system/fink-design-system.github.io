/** Rahmenunabhängige Logik der Tag-Eingabe (fink-tag-input 0.10.1); das Feld selbst ist das Textfeld der Basis. */
export interface Eigenschaften {
	label: string;
	value?: string[];
	options?: string[];
	allowCustom?: boolean;
	max?: number;
	hint?: string;
	placeholder?: string;
	disabled?: boolean;
	onFinkChange?: (werte: string[]) => void;
}

export const TEXTE = {
	hinweis: 'Mit Enter oder Komma übernehmen, Rücktaste entfernt den letzten Eintrag.',
	ausgewaehlt: (label: string) => `Ausgewählt für ${label}`,
	entfernen: (v: string) => `${v} entfernen`,
};

interface Stand {
	werte: string[];
	entwurf: string;
	status: string;
	fehler: string;
}

export const anfang = (value?: string[]): Stand => ({ werte: value ?? [], entwurf: '', status: '', fehler: '' });

function uebernimm(s: Stand, p: Eigenschaften, roh: string): Stand {
	const wert = roh.trim().replace(/,$/, '').trim();
	if (!wert) return s;
	const option = p.options?.find((o) => o.toLowerCase() === wert.toLowerCase());
	if (!option && p.allowCustom === false) return { ...s, fehler: `${wert} steht nicht zur Auswahl.` };
	const neu = option ?? wert;
	if (s.werte.some((v) => v.toLowerCase() === neu.toLowerCase())) return { ...s, fehler: `${neu} ist bereits ausgewählt.` };
	if (p.max && s.werte.length >= p.max) return { ...s, fehler: `Höchstens ${p.max} Einträge möglich.` };
	return { werte: [...s.werte, neu], entwurf: '', status: `${neu} hinzugefügt`, fehler: '' };
}

/** Zustand mit den drei Wegen, ihn zu ändern; meldet jede Änderung der Werte. */
export function tagSteuerung(p: () => Eigenschaften, stand: () => Stand, setze: (s: Stand) => void) {
	const wende = (neu: Stand) => {
		const geaendert = neu.werte !== stand().werte;
		setze(neu);
		if (geaendert) p().onFinkChange?.(neu.werte);
	};
	const entferne = (wert: string) => wende({ ...stand(), werte: stand().werte.filter((v) => v !== wert), status: `${wert} entfernt` });
	return {
		entferne,
		taste(e: Event) {
			const taste = (e as KeyboardEvent).key;
			const feld = e.target as HTMLInputElement;
			if (taste === 'Enter' || taste === ',') {
				e.preventDefault();
				wende(uebernimm(stand(), p(), feld.value));
			} else if (taste === 'Backspace' && feld.value === '' && stand().werte.length) entferne(stand().werte.at(-1)!);
		},
		eingabe(e: Event, text: string) {
			const neu = { ...stand(), entwurf: text, fehler: '' };
			// Nur die Auswahl aus der Vorschlagsliste (kein Tippen) übernimmt sofort.
			const art = (e as InputEvent).inputType;
			const gewaehlt = (art === undefined || art === 'insertReplacementText') && p().options?.includes(text);
			wende(gewaehlt ? uebernimm(neu, p(), text) : neu);
		},
	};
}

/** Eigenschaften für das Textfeld der Basis. */
export function feldWerte(p: Eigenschaften, s: Stand, t: ReturnType<typeof tagSteuerung>) {
	return {
		label: p.label,
		value: s.entwurf,
		suggestions: p.options?.filter((o) => !s.werte.includes(o)),
		placeholder: p.placeholder,
		hint: p.hint ?? TEXTE.hinweis,
		disabled: p.disabled || (!!p.max && s.werte.length >= p.max),
		msg: s.fehler || undefined,
		touched: !!s.fehler,
		on: { onInput: t.eingabe, onKeyDown: t.taste },
	};
}

/**
 * Rahmenunabhängige Logik des Textfelds mit dem Funktionsumfang von kol-input-text 5.0.0. Alle vier
 * Nachbauten nutzen sie; die Zählung rechnet sie jeder Basis voll an.
 */

export type Meldungsart = 'error' | 'info' | 'success' | 'warning' | 'default';
export interface Meldung {
	_description: string;
	_type?: Meldungsart;
	_alert?: boolean;
}
export type Beschriftung = string | { text: string; lang?: string }[];
export type Icon = string | { icon: string; label?: string; style?: Record<string, string> };
export type Ausrichtung = 'top' | 'right' | 'bottom' | 'left';
export interface Rueckrufe {
	onFocus?: (e: Event) => void;
	onBlur?: (e: Event) => void;
	onClick?: (e: Event) => void;
	onKeyDown?: (e: Event) => void;
	onInput?: (e: Event, wert: string) => void;
	onChange?: (e: Event, wert: string) => void;
}
export interface Eigenschaften {
	label: Beschriftung;
	accessKey?: string;
	ariaDetails?: string;
	autoComplete?: string;
	disabled?: boolean;
	hasCounter?: boolean;
	hideLabel?: boolean;
	hideMsg?: boolean;
	hint?: string;
	icons?: string | { left?: Icon; right?: Icon };
	infoPopover?: { _label: string; _content: string; _icons?: string };
	maxLength?: number;
	maxLengthBehavior?: 'hard' | 'soft';
	msg?: string | Meldung;
	name?: string;
	on?: Rueckrufe;
	pattern?: string;
	placeholder?: string;
	readOnly?: boolean;
	required?: boolean;
	shortKey?: string;
	smartButton?: { _label: string; _icons?: string; _hideLabel?: boolean; _disabled?: boolean; _on?: { onClick?: (e: Event) => void } };
	spellCheck?: boolean;
	suggestions?: (string | number)[];
	syncValueBySelector?: string;
	tooltipAlign?: Ausrichtung;
	touched?: boolean;
	type?: 'text' | 'search' | 'tel' | 'url';
	value?: string;
	variant?: string;
}

export const TEXTE = {
	leeren: 'Suche löschen',
	schreibgeschuetzt: 'schreibgeschützt',
	imFeld: (label: string) => `in Feld ${label}: `,
	grenze: (n: number) => `Es können bis zu ${n} Zeichen eingegeben werden.`,
};
const ARTNAMEN: Record<Meldungsart, string> = { error: '⚠', info: 'ℹ', success: '✓', warning: '!', default: '•' };
export const meldungsZeichen = (art: Meldungsart) => ARTNAMEN[art];

export const klartext = (label: Beschriftung) => (typeof label === 'string' ? label : label.map((s) => s.text).join('')).trim();

export function meldung(msg: Eigenschaften['msg']): Required<Pick<Meldung, '_type' | '_description'>> & Meldung | undefined {
	if (!msg) return undefined;
	const m = typeof msg === 'string' ? { _description: msg } : msg;
	return m._description ? { ...m, _type: m._type ?? 'error' } : undefined;
}

/** Zustand der Meldung und die Verkettung (aria-describedby) in der Reihenfolge Meldung, Hinweis, Zeichengrenze. */
export function aria(id: string, p: Eigenschaften, touched: boolean) {
	const m = touched ? meldung(p.msg) : undefined;
	const grenzeHinweis = typeof p.maxLength === 'number' && !p.hasCounter;
	const describedBy = [m && `${id}-msg`, p.hint && `${id}-hint`, grenzeHinweis && `${id}-grenze`].filter(Boolean).join(' ') || undefined;
	return { m, grenzeHinweis, describedBy, fehler: m?._type === 'error' };
}

export const sichtbarerZaehler = (p: Eigenschaften) => !!p.hasCounter && !(p.maxLengthBehavior === 'soft' && typeof p.maxLength !== 'number');

/** Attribute des nativen Eingabefelds, die für alle Basen gleich sind. */
export function eingabeAttribute(id: string, p: Eigenschaften, touched: boolean) {
	const a = aria(id, p, touched);
	return {
		id,
		type: p.type ?? 'text',
		name: p.name || undefined,
		placeholder: p.placeholder,
		pattern: p.pattern,
		disabled: !!p.disabled,
		required: !!p.required,
		title: '',
		autocapitalize: 'off',
		autocorrect: 'off',
		autocomplete: p.autoComplete ?? 'off',
		maxlength: (p.maxLengthBehavior ?? 'hard') === 'hard' ? p.maxLength : undefined,
		accesskey: p.accessKey || undefined,
		'aria-keyshortcuts': p.shortKey || undefined,
		'aria-describedby': a.describedBy,
		'aria-details': p.ariaDetails?.split(/\s+/).filter((ref) => ref && document.getElementById(ref)).join(' ') || undefined,
		'aria-invalid': a.fehler ? ('true' as const) : undefined,
		'aria-label': p.hideLabel ? klartext(p.label) || undefined : undefined,
	};
}

/** Tastenkürzel in der Beschriftung: der Buchstabe wird unterstrichen, sonst steht das Kürzel dahinter. */
export function kuerzel(text: string, p: Eigenschaften) {
	const taste = p.accessKey || p.shortKey;
	if (!taste) return { vor: text, marke: '', nach: '', anhang: '' };
	const i = taste.length === 1 ? text.toLowerCase().indexOf(taste.toLowerCase()) : -1;
	return i < 0 ? { vor: text, marke: '', nach: '', anhang: taste } : { vor: text.slice(0, i), marke: text[i], nach: text.slice(i + 1), anhang: '' };
}

export const symbol = (icons: Eigenschaften['icons'], seite: 'left' | 'right') => {
	const i = typeof icons === 'string' ? (seite === 'left' ? icons : undefined) : icons?.[seite];
	return typeof i === 'string' ? { icon: i, label: undefined, style: undefined } : i;
};

function zaehlerTexte(p: Eigenschaften, n: number) {
	const max = p.maxLength;
	if (typeof max !== 'number') return { sichtbar: `${n} Zeichen`, ansage: `${n} Zeichen` };
	if (p.maxLengthBehavior === 'soft') {
		const text = n > max ? `Es sind ${n - max} Zeichen zu viel.` : `Es sind noch ${max - n} Zeichen verfügbar.`;
		return { sichtbar: text, ansage: text };
	}
	return { sichtbar: `${n}/${max} Zeichen`, ansage: `${n} von ${max} Zeichen${n >= max ? ' Zeichenlimit erreicht!' : ''}` };
}

/** Zeichenzähler: sichtbare Zahl sofort, Ansage für Vorleseprogramme erst nach einer Sekunde Ruhe. */
export class Zaehler {
	sichtbar: HTMLElement | null = null;
	ansage: HTMLElement | null = null;
	private uhr?: ReturnType<typeof setTimeout>;
	private wechsel = false;

	zeige(p: Eigenschaften, wert: string, sofort = false) {
		if (this.sichtbar) {
			this.sichtbar.textContent = zaehlerTexte(p, wert.length).sichtbar;
			this.sichtbar.classList.toggle('tf-zaehler--zuviel', p.maxLengthBehavior === 'soft' && wert.length > (p.maxLength ?? Infinity));
		}
		this.spaeter(p, wert, sofort ? 0 : 1000);
	}

	/** Erneut ansagen (Fokus oder Tippen an der harten Grenze): ein angehängtes Leerzeichen ändert den Text. */
	erneut(p: Eigenschaften, wert: string) {
		this.wechsel = !this.wechsel;
		this.spaeter(p, wert, 1000, this.wechsel ? '\u00a0' : '');
	}

	private spaeter(p: Eigenschaften, wert: string, ms: number, zusatz = '') {
		clearTimeout(this.uhr);
		const setze = () => this.ansage && (this.ansage.textContent = zaehlerTexte(p, wert.length).ansage + zusatz);
		if (ms) this.uhr = setTimeout(setze, ms);
		else setze();
	}

	ende() {
		clearTimeout(this.uhr);
	}
}

/**
 * Rückrufe wie bei KoliBri: onFocus und onBlur nur beim Betreten und Verlassen des ganzen Bausteins, das
 * Verlassen setzt „berührt". Enter im Feld sendet das Formular (das erledigt der Browser beim nativen Feld).
 */
export function ereignisse(wurzel: () => Element | null, p: () => Eigenschaften, beruehrt: () => void, fokus: (im: boolean) => void) {
	let drin = false;
	return {
		focus(e: Event) {
			fokus(true);
			if (drin) return;
			drin = true;
			p().on?.onFocus?.(e);
		},
		blur(e: FocusEvent) {
			fokus(false);
			if (p().disabled || !drin || wurzel()?.contains(e.relatedTarget as Node)) return;
			drin = false;
			beruehrt();
			p().on?.onBlur?.(e);
		},
	};
}

export function gleicheAb(selector: string | undefined, wert: string) {
	const ziel = selector ? document.querySelector<HTMLInputElement>(selector) : null;
	if (ziel) ziel.value = wert;
}

const GUELTIGKEIT = ['badInput', 'customError', 'patternMismatch', 'rangeOverflow', 'rangeUnderflow', 'stepMismatch', 'tooLong', 'tooShort', 'typeMismatch', 'valid', 'valueMissing'] as const;

/** Die Methoden des Bausteins, alle auf dem nativen Feld. */
export function methoden(feld: () => HTMLInputElement | null | undefined) {
	return {
		getValue: () => feld()?.value,
		getValidity: () => {
			const v = feld()?.validity;
			return v && (Object.fromEntries(GUELTIGKEIT.map((k) => [k, v[k]])) as Record<(typeof GUELTIGKEIT)[number], boolean>);
		},
		focus: (optionen?: FocusOptions) => feld()?.focus(optionen),
		click: () => feld()?.click(),
		selectionStart: () => feld()?.selectionStart,
		selectionEnd: () => feld()?.selectionEnd,
		setSelectionStart: (start: number) => feld()?.setSelectionRange(start, start),
		setSelectionRange: (start: number, ende: number, richtung?: 'forward' | 'backward' | 'none') => feld()?.setSelectionRange(start, ende, richtung),
		setRangeText: (text: string, start?: number, ende?: number, modus?: SelectionMode) =>
			start !== undefined && ende !== undefined ? feld()?.setRangeText(text, start, ende, modus) : feld()?.setRangeText(text),
	};
}
export type Methoden = ReturnType<typeof methoden>;

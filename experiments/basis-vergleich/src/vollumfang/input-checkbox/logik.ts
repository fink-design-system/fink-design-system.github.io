/** Rahmenunabhängige Logik des Kontrollkästchens (kol-input-checkbox 5.0.0). */
import { meldung, type Eigenschaften as Textfeld } from '../input-text/logik';

type Gemeinsam =
	| 'label'
	| 'accessKey'
	| 'ariaDetails'
	| 'disabled'
	| 'hideLabel'
	| 'hideMsg'
	| 'hint'
	| 'infoPopover'
	| 'msg'
	| 'name'
	| 'required'
	| 'shortKey'
	| 'syncValueBySelector'
	| 'tooltipAlign'
	| 'touched';
export interface Eigenschaften extends Pick<Textfeld, Gemeinsam> {
	ariaControls?: string;
	ariaExpanded?: boolean;
	checked?: boolean;
	icons?: { checked?: string; indeterminate?: string; unchecked?: string };
	indeterminate?: boolean;
	labelAlign?: 'left' | 'right';
	on?: {
		onFocus?: (e: Event) => void;
		onBlur?: (e: Event) => void;
		onClick?: (e: Event) => void;
		onKeyDown?: (e: Event) => void;
		onInput?: (e: Event, wert: unknown) => void;
		onChange?: (e: Event, wert: unknown) => void;
	};
	value?: unknown;
	variant?: 'default' | 'switch' | 'button';
}

/** Modellwert: angehakt der Wert (Vorgabe true), sonst null. */
export const modellwert = (p: Eigenschaften, an: boolean) => (an ? (p.value === undefined ? true : p.value) : null);

/**
 * Enter auf dem Kästchen sendet das Formular; von selbst tut der Browser das nur bei Textfeldern. Entschieden wird wie bei
 * KoliBri erst nach dem Ereignis, damit preventDefault() auch von weiter außen wirkt.
 */
export function sendeMitEnter(e: KeyboardEvent) {
	if (e.key !== 'Enter' || e.isComposing) return;
	const formular = (e.target as HTMLInputElement).form;
	setTimeout(() => !e.defaultPrevented && formular?.requestSubmit());
}

export function zeichen(p: Eigenschaften, an: boolean, halb: boolean) {
	const klasse = halb ? p.icons?.indeterminate : an ? p.icons?.checked : p.icons?.unchecked;
	return { klasse: klasse ?? '', text: klasse ? '' : halb ? '–' : an ? '✓' : p.variant === 'switch' ? '✕' : '' };
}

export function aria(id: string, p: Eigenschaften, beruehrt: boolean) {
	const m = beruehrt ? meldung(p.msg) : undefined;
	return { m, describedBy: [m && `${id}-msg`, p.hint && `${id}-hint`].filter(Boolean).join(' ') || undefined, fehler: m?._type === 'error' };
}

export const klassen = (p: Eigenschaften, an: boolean, halb: boolean, art?: string) =>
	[
		'cb',
		`cb--${p.variant ?? 'default'}`,
		`cb--label-${p.labelAlign ?? 'right'}`,
		an && 'cb--an',
		halb && 'cb--halb',
		p.disabled && 'cb--aus',
		p.required && 'cb--pflicht',
		p.hideLabel && 'tf--ohne-label',
		art && `tf--${art}`,
	]
		.filter(Boolean)
		.join(' ');

/** Attribute des nativen Kästchens, die für alle Basen gleich sind. */
export function attribute(id: string, p: Eigenschaften, beruehrt: boolean, label: string) {
	const a = aria(id, p, beruehrt);
	return {
		name: p.name || undefined,
		accesskey: p.accessKey || undefined,
		'aria-controls': p.ariaControls || undefined,
		'aria-describedby': a.describedBy,
		'aria-details':
			p.ariaDetails
				?.split(/\s+/)
				.filter((r) => r && document.getElementById(r))
				.join(' ') || undefined,
		'aria-expanded': p.ariaExpanded === undefined ? undefined : String(p.ariaExpanded),
		'aria-invalid': a.fehler ? 'true' : undefined,
		'aria-keyshortcuts': p.shortKey || undefined,
		'aria-label': p.hideLabel ? label || undefined : undefined,
	};
}

/** Rahmenunabhängige Logik des Knopfs (kol-button 5.0.0). */
import { klartext, kuerzel, type Ausrichtung, type Icon } from '../input-text/logik';

export interface Eigenschaften {
	label: string;
	accessKey?: string;
	ariaControls?: string;
	ariaDescription?: string;
	ariaExpanded?: boolean;
	ariaLabel?: string;
	ariaSelected?: boolean;
	disabled?: boolean;
	hideLabel?: boolean;
	icons?: string | { left?: Icon; right?: Icon; top?: Icon; bottom?: Icon };
	inline?: boolean;
	name?: string;
	on?: { onClick?: (e: Event, wert?: unknown) => void; onMouseDown?: (e: Event) => void };
	role?: 'link' | 'tab' | 'treeitem';
	shortKey?: string;
	syncValueBySelector?: string;
	tooltipAlign?: Ausrichtung;
	type?: 'button' | 'submit' | 'reset';
	value?: unknown;
	variant?: string;
}

export function symbole(icons: Eigenschaften['icons']) {
	const o = typeof icons === 'string' ? { left: icons } : (icons ?? {});
	return Object.fromEntries(
		(['left', 'right', 'top', 'bottom'] as const).flatMap((s) => {
			const i = (o as Record<string, Icon | undefined>)[s];
			return i ? [[s, typeof i === 'string' ? { icon: i, label: undefined, style: undefined } : i]] : [];
		}),
	) as Partial<Record<'left' | 'right' | 'top' | 'bottom', { icon: string; label?: string; style?: Record<string, string> }>>;
}

/** Name fürs Vorlesen: ariaLabel nur, wenn es die sichtbare Beschriftung enthält. */
export function name(p: Eigenschaften) {
	const text = klartext(p.label);
	const eigen = p.ariaLabel?.trim();
	if (eigen && eigen.toLowerCase().includes(text.toLowerCase())) return eigen;
	return p.hideLabel && text ? text : undefined;
}

export const marke = (p: Eigenschaften) => kuerzel(p.label, p as any);
export const tippText = (p: Eigenschaften) =>
	p.hideLabel && klartext(p.label) ? [klartext(p.label), p.accessKey || p.shortKey].filter(Boolean).join(' ') : undefined;
export const klassen = (p: Eigenschaften) =>
	['bt', p.variant && `bt--${p.variant}`, p.disabled && 'bt--aus', p.hideLabel && 'bt--ohne-label', p.inline ? 'bt--inline' : 'bt--allein']
		.filter(Boolean)
		.join(' ');

/** Attribute des nativen Knopfs; „false“ und leere Werte entfallen. */
export function attribute(p: Eigenschaften, id: string) {
	return {
		type: p.type ?? 'button',
		name: p.name || undefined,
		value: typeof p.value === 'string' || typeof p.value === 'number' ? String(p.value) : undefined,
		role: p.role,
		accesskey: p.accessKey || undefined,
		'aria-controls': p.ariaControls || undefined,
		'aria-describedby': p.ariaDescription?.trim() ? id : undefined,
		'aria-expanded': p.ariaExpanded ? ('true' as const) : undefined,
		'aria-selected': p.ariaSelected ? ('true' as const) : undefined,
		'aria-keyshortcuts': p.shortKey || undefined,
		'aria-label': name(p),
	};
}

export function setzeAttribute(el: Element, werte: Record<string, string | undefined>) {
	for (const [n, w] of Object.entries(werte)) {
		if (w === undefined) el.removeAttribute(n);
		else el.setAttribute(n, w);
	}
}

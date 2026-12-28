/** Rahmenunabhängige Logik der Reiter (kol-tabs 5.0.0). */
export interface Reiter {
	_label: string;
	_icons?: string;
	_disabled?: boolean;
	_hideLabel?: boolean;
	_tooltipAlign?: 'top' | 'right' | 'bottom' | 'left';
	_on?: { onSelect?: (e: Event, index: number) => void };
}
export interface Eigenschaften {
	align?: 'top' | 'right' | 'bottom' | 'left';
	behavior?: 'select-automatic' | 'select-manual';
	hasCreateButton?: boolean;
	label: string;
	on?: { onSelect?: (e: Event, index: number) => void; onCreate?: (e: Event) => void };
	selected?: number;
	tabs: Reiter[];
	variant?: string;
}

export const NEU = 'Neu';

/** Erlaubte Auswahl: innerhalb der Grenzen und nicht auf einem gesperrten Reiter. */
export function gueltig(tabs: Reiter[], wunsch = 0) {
	const start = Math.min(Math.max(wunsch, 0), tabs.length - 1);
	for (let i = 0; i < tabs.length; i++) if (!tabs[(start + i) % tabs.length]._disabled) return (start + i) % tabs.length;
	return start;
}

export function melde(p: Eigenschaften, e: Event, index: number) {
	p.tabs[index]?._on?.onSelect?.(e, index);
	p.on?.onSelect?.(e, index);
}

export const klassen = (p: Eigenschaften) => `tb tb--${p.align ?? 'top'}${p.variant ? ` tb--${p.variant}` : ''}`;

/**
 * Pfeiltasten für Basen, deren Führung gesperrte Reiter nicht überspringt oder keine manuelle Aktivierung
 * kennt: Der Fokus läuft um, bei automatischer Aktivierung wird der Reiter gleich gewählt.
 */
export function pfeiltaste(e: KeyboardEvent, liste: ParentNode, fokussiert: Element | null, manuell: boolean) {
	if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
	e.stopPropagation();
	e.preventDefault();
	if (e.type !== 'keydown') return;
	const reiter = [...liste.querySelectorAll<HTMLElement>('.tb-reiter:not([disabled], [aria-disabled="true"])')];
	const i = reiter.indexOf(fokussiert as HTMLElement);
	const ziel = reiter[(i + (e.key === 'ArrowRight' ? 1 : -1) + reiter.length) % reiter.length];
	ziel?.focus();
	if (!manuell) ziel?.click();
}

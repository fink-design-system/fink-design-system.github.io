/** Rahmenunabhängige Logik des Dialogs (kol-dialog 5.0.0). */
import type { Beschriftung } from '../input-text/logik';

export interface Eigenschaften {
	label: Beschriftung;
	level?: number;
	on?: { onClose?: () => void; onCancel?: (e: Event) => void; onToggle?: (offen: boolean) => void };
	variant?: 'blank' | 'card';
	width?: string;
}

export const SCHLIESSEN = 'Schließen';

/** Öffnen, Schließen, Escape und Fokusrückgabe; `zeige` bringt den Zustand auf den Schirm. */
export function steuerung(p: () => Eigenschaften, zeige: (modus: 'modal' | 'offen' | null) => void) {
	let modus: 'modal' | 'offen' | null = null;
	let vorher: HTMLElement | null = null;
	const setze = (neu: typeof modus) => {
		modus = neu;
		zeige(neu);
	};
	const show = (modal = false) => {
		if (modus) return;
		vorher = document.activeElement as HTMLElement | null;
		setze(modal ? 'modal' : 'offen');
		p().on?.onToggle?.(true);
	};
	const close = () => {
		if (!modus) return;
		setze(null);
		p().on?.onClose?.();
		p().on?.onToggle?.(false);
		const ziel = vorher;
		setTimeout(() => ziel?.isConnected && ziel.focus());
	};
	return {
		show,
		close,
		closeModal: close,
		showModal: () => show(true),
		openModal: () => show(true),
		/** Escape schließt nur den modalen Dialog; onCancel kann das verhindern. */
		taste(e: KeyboardEvent) {
			if (e.key !== 'Escape' || modus !== 'modal') return;
			e.preventDefault();
			const abbruch = new Event('cancel', { cancelable: true });
			p().on?.onCancel?.(abbruch);
			if (!abbruch.defaultPrevented) close();
		},
	};
}

import type { Ausrichtung } from '../input-text/logik';

/** Eigener Tooltip: erscheint 300 ms nach Überfahren oder Fokus, Escape schließt ihn. */
export function tipp(ziel: HTMLElement, text: () => string | undefined, seite: () => Ausrichtung) {
	let uhr: ReturnType<typeof setTimeout>;
	let blase: HTMLElement | undefined;
	const zu = () => {
		clearTimeout(uhr);
		blase?.remove();
		blase = undefined;
		document.removeEventListener('keydown', escape);
	};
	const escape = (e: KeyboardEvent) => e.key === 'Escape' && zu();
	const auf = () => {
		clearTimeout(uhr);
		uhr = setTimeout(() => {
			const inhalt = text();
			if (!inhalt || blase) return;
			blase = document.body.appendChild(document.createElement('div'));
			blase.className = `tf-tipp tf-tipp--${seite()}`;
			blase.setAttribute('role', 'tooltip');
			blase.textContent = inhalt;
			const r = ziel.getBoundingClientRect();
			const s = seite();
			blase.style.left = `${scrollX + (s === 'left' ? r.left - blase.offsetWidth - 8 : s === 'right' ? r.right + 8 : r.left)}px`;
			blase.style.top = `${scrollY + (s === 'top' ? r.top - blase.offsetHeight - 8 : s === 'bottom' ? r.bottom + 8 : r.top)}px`;
			document.addEventListener('keydown', escape);
		}, 300);
	};
	ziel.addEventListener('mouseenter', auf);
	ziel.addEventListener('focusin', auf);
	ziel.addEventListener('mouseleave', zu);
	ziel.addEventListener('focusout', zu);
}

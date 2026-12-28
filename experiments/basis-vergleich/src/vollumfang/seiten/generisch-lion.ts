/** Gemeinsame Anwendung der Lion-Seiten. Prüfstand. */
import { html } from 'lit';
import { lionSeite } from '../../stichprobe/geruest-lion';
import { eigenschaften, type Pruef } from './generisch';

export function lionAnwendung(tag: string, pruef: Pruef) {
	lionSeite('Baustein', '', html``);
	let el = document.createElement(tag) as HTMLElement & { p: unknown };
	document.querySelector('main')!.insertBefore(el, document.getElementById('event-log'));
	let props = pruef.start;
	let stand: unknown;
	window.setze = (p) => {
		props = { ...props, ...p };
		const { neu, inhalt, rest } = eigenschaften(pruef, props);
		// Wie der Schlüsselwechsel bei React: „neu“ baut das Element frisch auf.
		if (neu !== stand) {
			stand = neu;
			const frisch = document.createElement(tag) as typeof el;
			el.replaceWith(frisch);
			window.feld = el = frisch;
		}
		if (Array.isArray(inhalt)) {
			if (!el.children.length) el.append(...inhalt.map((t) => Object.assign(document.createElement('p'), { textContent: t })));
		} else if (inhalt !== undefined) el.textContent = inhalt;
		el.p = rest;
	};
	window.feld = el;
	window.setze({});
}

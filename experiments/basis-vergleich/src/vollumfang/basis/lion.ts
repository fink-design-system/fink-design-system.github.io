/** Gemeinsames für die Lit-Bausteine der Lion-Basis, für die Lion keinen Baustein hat. */
import { html, nothing, unsafeCSS } from 'lit';
import type { Beschriftung } from '../input-text/logik';
import { tipp } from './tipp-lion';
import basis from './basis.css?inline';

export const stile = (...css: string[]) => [basis, ...css].map((c) => unsafeCSS(c));

export const text = (label: Beschriftung) => (typeof label === 'string' ? label : label.map((s) => html`<span lang=${s.lang ?? nothing}>${s.text}</span>`));

export function ueberschrift(level: number | undefined, klasse: string, inhalt: unknown, id = 'titel') {
	switch (level) {
		case 1:
			return html`<h1 id=${id} class=${klasse}>${inhalt}</h1>`;
		case 2:
			return html`<h2 id=${id} class=${klasse}>${inhalt}</h2>`;
		case 3:
			return html`<h3 id=${id} class=${klasse}>${inhalt}</h3>`;
		case 4:
			return html`<h4 id=${id} class=${klasse}>${inhalt}</h4>`;
		case 5:
			return html`<h5 id=${id} class=${klasse}>${inhalt}</h5>`;
		case 6:
			return html`<h6 id=${id} class=${klasse}>${inhalt}</h6>`;
		default:
			return html`<strong id=${id} class=${klasse}>${inhalt}</strong>`;
	}
}

/** Tooltips im Schatten-DOM: der Tooltip hängt am body, seine Gestaltung wird dort eingehängt. */
export function tipps(wurzel: ParentNode) {
	if (!document.querySelector('style[data-vu]')) document.head.appendChild(Object.assign(document.createElement('style'), { textContent: basis })).dataset.vu = '';
	for (const el of wurzel.querySelectorAll<HTMLElement>('[data-tipp]:not([data-tipp-da])')) {
		el.dataset.tippDa = '';
		tipp(
			el,
			() => el.dataset.tipp,
			() => 'top',
		);
	}
}

export const knopf = (name: string, zeichen: string, onClick: () => void, klasse = '') =>
	html`<button type="button" class="vu-knopf ${klasse}" aria-label=${name} data-tipp=${name} @click=${onClick}><span aria-hidden="true">${zeichen}</span></button>`;

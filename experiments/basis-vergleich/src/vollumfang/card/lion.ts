/** Karte auf Lion: Lion hat keinen Baustein dafür, das ist ein eigenes Lit-Element. */
import { LitElement, html, nothing } from 'lit';
import { SCHLIESSEN, type Eigenschaften } from './logik';
import { knopf, stile, text, tipps, ueberschrift } from '../basis/lion';
import stil from './stil.css?inline';

export class FinkLionKarte extends LitElement {
	static styles = stile(stil);
	static properties = { p: { attribute: false } };

	declare p: Eigenschaften;

	constructor() {
		super();
		this.p = { label: '' };
	}

	private get link() {
		return this.renderRoot.querySelector('a');
	}

	focus = (optionen?: FocusOptions) => this.link?.focus(optionen);
	click = () => this.link?.click();

	render() {
		const p = this.p;
		const titel = ueberschrift(p.level, 'kt-titel', text(p.label));
		return html`<article class="kt" aria-labelledby="titel">
			${p.href
				? html`<a class="kt-link" href=${p.href} target=${p.target || nothing} @focus=${(e: Event) => p.on?.onFocus?.(e)} @blur=${(e: Event) => p.on?.onBlur?.(e)}>${titel}</a>`
				: titel}
			${p.image ? html`<img class="kt-bild" src=${p.image.uri} alt=${p.image.alt} />` : nothing}
			<div><slot></slot></div>
			${p.hasCloser ? knopf(SCHLIESSEN, '✕', () => p.on?.onClose?.(new Event('Close')), 'kt-zu') : nothing}
		</article>`;
	}

	updated() {
		tipps(this.renderRoot);
	}
}

customElements.define('fink-lion-card', FinkLionKarte);

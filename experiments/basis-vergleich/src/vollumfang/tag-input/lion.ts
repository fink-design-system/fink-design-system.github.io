/** Tag-Eingabe auf Lion: das Lion-Textfeld und eine eigene Tag-Liste; Lion hat keinen Baustein für Tags. */
import { html, nothing, render } from 'lit';
import '../input-text/lion';
import { TEXTE, anfang, feldWerte, tagSteuerung, type Eigenschaften } from './logik';
import '../basis/basis.css';
import './stil.css';

export class FinkLionTagInput extends HTMLElement {
	private werte: Eigenschaften = { label: '' };
	private stand = anfang();
	private vorgabe?: string;
	private t = tagSteuerung(
		() => this.werte,
		() => this.stand,
		(s) => {
			this.stand = s;
			this.zeichne();
		},
	);

	set p(werte: Eigenschaften) {
		this.werte = werte;
		const vorgabe = werte.value?.join('\u0000');
		if (vorgabe !== this.vorgabe) {
			this.vorgabe = vorgabe;
			this.stand = { ...this.stand, werte: werte.value ?? [] };
		}
		this.zeichne();
	}

	private zeichne() {
		const p = this.werte;
		const s = this.stand;
		render(
			html`<div class="ti">
				<fink-lion-textfeld .p=${feldWerte(p, s, this.t)}><label slot="label"></label></fink-lion-textfeld>
				${s.werte.length
					? html`<ul class="ti-liste" aria-label=${TEXTE.ausgewaehlt(p.label)}>
							${s.werte.map(
								(v) => html`<li class="ti-tag">
									${v}<button type="button" class="vu-knopf" aria-label=${TEXTE.entfernen(v)} ?disabled=${p.disabled} @click=${() => this.t.entferne(v)}><span aria-hidden="true">✕</span></button>
								</li>`,
							)}
						</ul>`
					: nothing}
				<span class="vu-nurlesen" role="status">${s.status}</span>
			</div>`,
			this,
		);
	}
}

customElements.define('fink-lion-tag-input', FinkLionTagInput);

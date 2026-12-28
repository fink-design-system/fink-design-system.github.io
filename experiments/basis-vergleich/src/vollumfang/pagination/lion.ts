/**
 * Seitenblätterung auf Lion: eigenes Lit-Element. lion-pagination kennt weder Sprünge an Anfang und Ende noch
 * boundaryCount/siblingCount und ließe sich nur durch vollständiges Überschreiben seiner Darstellung nutzen.
 */
import { LitElement, html, nothing } from 'lit';
import { KNOEPFE, TEXTE, eintraege, sichtbar, stand, zahl, ziel, type Eigenschaften, type Richtung } from './logik';
import { stile, tipps } from '../basis/lion';
import stil from './stil.css?inline';

export class FinkLionBlaettern extends LitElement {
	static styles = stile(stil);
	static properties = { p: { attribute: false }, gewaehlt: { state: true } };

	declare p: Eigenschaften;
	declare gewaehlt?: number;
	private gemeldet?: string;

	constructor() {
		super();
		this.p = { max: 0, page: 1 };
	}

	willUpdate(changed: Map<string, unknown>) {
		if (changed.has('p') && (changed.get('p') as Eigenschaften | undefined)?.pageSize !== this.p.pageSize) this.gewaehlt = undefined;
	}

	private gehe(ev: Event, seite: number) {
		this.p.on?.onClick?.(ev, seite);
		this.p.on?.onChangePage?.(ev, seite);
	}

	private richtung(r: Richtung, seite: number, anzahl: number) {
		if (!sichtbar(this.p, r)) return nothing;
		const aus = r === 'first' || r === 'previous' ? seite <= 1 : seite >= anzahl;
		return html`<li>
			<button type="button" class="vu-knopf" aria-label=${KNOEPFE[r][0]} data-tipp=${KNOEPFE[r][0]} ?disabled=${aus} @click=${(e: Event) => this.gehe(e, ziel(r, seite, anzahl))}><span aria-hidden="true">${KNOEPFE[r][1]}</span></button>
		</li>`;
	}

	render() {
		const p = this.p;
		const s = stand(p, this.gewaehlt);
		return html`<div class="pg">
			<span role="status" aria-live="polite">${s.bereich}</span>
			<nav aria-label=${p.label || TEXTE.label}>
				<ul class="pg-liste">
					${this.richtung('first', s.seite, s.anzahl)}${this.richtung('previous', s.seite, s.anzahl)}
					${eintraege(s.seite, s.anzahl, p.boundaryCount, p.siblingCount).map((n) =>
						n === 'luecke'
							? html`<li aria-hidden="true">…</li>`
							: html`<li>
									<button type="button" class="vu-knopf" aria-current=${n === s.seite ? 'page' : nothing} aria-description="${TEXTE.seite} ${zahl(n)}" @click=${(e: Event) => n !== s.seite && this.gehe(e, n)}>${zahl(n)}</button>
								</li>`,
					)}
					${this.richtung('next', s.seite, s.anzahl)}${this.richtung('last', s.seite, s.anzahl)}
				</ul>
			</nav>
			${s.optionen.length
				? html`<label class="pg-groesse"
						>${TEXTE.jeSeite}<select
							@change=${(e: Event) => {
								this.gewaehlt = Number((e.target as HTMLSelectElement).value);
								p.on?.onChangePageSize?.(e, this.gewaehlt);
							}}
						>
							${s.optionen.map((n) => html`<option value=${n} ?selected=${n === s.groesse}>${n}</option>`)}
						</select></label
					>`
				: nothing}
		</div>`;
	}

	updated() {
		tipps(this.renderRoot);
		const s = stand(this.p, this.gewaehlt);
		const schluessel = `${s.seite}/${this.p.page}`;
		if (s.seite !== this.p.page && this.gemeldet !== schluessel) this.p.on?.onChangePage?.(new Event('change'), s.seite);
		this.gemeldet = schluessel;
	}
}

customElements.define('fink-lion-pagination', FinkLionBlaettern);

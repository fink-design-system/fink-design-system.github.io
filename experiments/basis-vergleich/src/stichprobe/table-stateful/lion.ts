import { css, html, LitElement } from 'lit';

export type Zeile = Record<string, string | number>;

export interface Spalte {
	key: string;
	label: string;
	/** Ordnung der Spalte (aufsteigend); die Anwendung liefert sie, der Baustein sortiert. */
	vergleiche: (a: Zeile, b: Zeile) => number;
	textAlign?: 'left' | 'right';
}

type Richtung = 'none' | 'asc' | 'desc';

const WEITER: Record<Richtung, Richtung> = { none: 'asc', asc: 'desc', desc: 'none' };
const ARIA: Record<Richtung, string> = { none: 'none', asc: 'ascending', desc: 'descending' };

/**
 * Sortierbare Tabelle auf Lion: Lion bietet keine Tabelle, das Raster mit Sortierknöpfen, aria-sort und dem
 * Zyklus der Vorgabe (aufsteigend, absteigend, unsortiert) ist hier vollständig selbst gebaut. Die Sortierung
 * meldet der Baustein als `sort`-Ereignis (detail: { key, richtung }).
 */
export class FinkLionTabelle extends LitElement {
	static get properties() {
		return { label: String, spalten: Array, zeilen: Array };
	}

	declare label: string;
	declare spalten: Spalte[];
	declare zeilen: Zeile[];

	private key = '';
	private richtung: Richtung = 'none';

	private sortiere(key: string) {
		this.richtung = this.key === key ? WEITER[this.richtung] : 'asc';
		this.key = key;
		this.dispatchEvent(new CustomEvent('sort', { detail: { key: this.key, richtung: this.richtung } }));
		this.requestUpdate();
	}

	/** Zeilen in der aktuellen Ordnung. */
	private reihenfolge(): Zeile[] {
		const spalte = this.spalten.find((s) => s.key === this.key);
		const reihenfolge = [...this.zeilen];
		if (spalte && this.richtung !== 'none') {
			reihenfolge.sort((a, b) => (this.richtung === 'asc' ? spalte.vergleiche(a, b) : spalte.vergleiche(b, a)));
		}
		return reihenfolge;
	}

	render() {
		return html`
			<table aria-label=${this.label}>
				<thead>
					<tr>
						${this.spalten.map(
							(spalte) => html`
								<th scope="col" aria-sort=${ARIA[this.key === spalte.key ? this.richtung : 'none']} class=${spalte.textAlign === 'right' ? 'rechts' : ''}>
									<button type="button" @click=${() => this.sortiere(spalte.key)}>${spalte.label}</button>
								</th>
							`,
						)}
					</tr>
				</thead>
				<tbody>
					${this.reihenfolge().map(
						(zeile) => html`
							<tr>
								${this.spalten.map((spalte) => html`<td class=${spalte.textAlign === 'right' ? 'rechts' : ''}>${zeile[spalte.key]}</td>`)}
							</tr>
						`,
					)}
				</tbody>
			</table>
		`;
	}

	static styles = css`
		/* Der Rollbereich entspricht dem von KoliBri: bei 320 Pixeln scrollt die Tabelle im Baustein, nicht die Seite. */
		:host {
			display: block;
			font-family: var(--fink-font-family);
			color: var(--fink-color-text);
			overflow-x: auto;
		}

		table {
			width: 100%;
			border-collapse: collapse;
			font-size: var(--fink-type-scale-sm);
		}

		th,
		td {
			padding: var(--fink-space-2) var(--fink-space-3);
			border: var(--fink-border-width) solid var(--fink-color-mute-variant);
			text-align: left;
		}

		.rechts {
			text-align: right;
		}

		th button {
			display: inline-flex;
			align-items: center;
			gap: var(--fink-space-1);
			padding: var(--fink-space-1) var(--fink-space-2);
			border: var(--fink-border-width) solid transparent;
			border-radius: var(--fink-radius-sm);
			background: transparent;
			color: inherit;
			font: inherit;
			font-weight: var(--fink-font-weight-bold);
			cursor: pointer;
		}

		th button::after {
			content: '';
			width: var(--fink-space-2);
			height: var(--fink-space-2);
			border: solid var(--fink-color-subtle);
			border-width: 0 2px 2px 0;
			opacity: 0.6;
		}

		th[aria-sort='ascending'] button::after {
			transform: rotate(-135deg);
			border-color: var(--fink-color-primary);
			opacity: 1;
		}

		th[aria-sort='descending'] button::after {
			transform: rotate(45deg);
			border-color: var(--fink-color-primary);
			opacity: 1;
		}

		th button:focus-visible {
			outline: 3px solid var(--fink-color-primary);
			outline-offset: 2px;
		}

		tbody tr:nth-child(even) td {
			background: var(--fink-color-mute);
		}

		@media (forced-colors: active) {
			th,
			td {
				border-color: CanvasText;
			}

			th button:focus-visible {
				outline-color: Highlight;
			}
		}
	`;
}

customElements.define('fink-lion-tabelle', FinkLionTabelle);

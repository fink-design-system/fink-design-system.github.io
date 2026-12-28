/** Tabelle auf Lion: Lion hat keinen Tabellen-Baustein; die Tabelle ist eigen, Blätterung und Dialog wie auf dieser Basis. */
import { html, nothing, render } from 'lit';
import '../pagination/lion';
import '../dialog/lion';
import { TEXTE, anfang, ansicht, blaetterEigenschaften, fixiere, gleicheStandAb, pfeilZwischenFeldern, positionen, schluessel, tabellenSteuerung, zeichen, type Eigenschaften, type Spalte, type Stand, type Zeile } from './logik';
import { klartext } from '../input-text/logik';
import '../basis/basis.css';
import './stil.css';

type Dialog = HTMLElement & { p: unknown; openModal: () => void; close: () => void };

export class FinkLionTabelle extends HTMLElement {
	private werte?: Eigenschaften;
	private stand!: Stand;
	private vorher!: ReturnType<typeof zeichen>;
	private geladen = false;
	private entwurf: Spalte[] = [];
	private fehler = '';
	private dialog?: Dialog;
	private formular = document.createElement('div');
	private t = tabellenSteuerung(
		() => this.werte!,
		() => this.stand,
		(s) => {
			this.stand = s;
			this.zeichne();
		},
	);
	getSelection = this.t.getSelection;
	resetSort = this.t.resetSort;

	set p(werte: Eigenschaften) {
		if (!this.werte) this.stand = anfang(werte);
		else this.stand = gleicheStandAb(this.stand, werte, this.vorher);
		this.werte = werte;
		this.vorher = zeichen(werte);
		this.zeichne();
	}

	private oeffne() {
		if (!this.dialog) {
			this.dialog = document.createElement('fink-lion-dialog-voll') as Dialog;
			this.dialog.append(this.formular);
			this.append(this.dialog);
		}
		this.entwurf = this.stand.spalten;
		this.fehler = '';
		this.zeichneDialog();
		this.dialog.p = { label: TEXTE.einstellungen, variant: 'card', width: 'fit-content' };
		this.dialog.openModal();
	}

	private zeichneDialog() {
		const aendere = (key: string, werte: Partial<Spalte>) => {
			this.entwurf = this.entwurf.map((s) => (s.key === key ? { ...s, ...werte } : s));
			this.zeichneDialog();
		};
		const schiebe = (i: number, um: number) => {
			const neu = [...this.entwurf];
			neu.splice(i + um, 0, ...neu.splice(i, 1));
			this.entwurf = neu;
			this.zeichneDialog();
		};
		render(
			html`${this.fehler ? html`<p class="ts-fehler" role="alert">${this.fehler}</p>` : nothing}
				<form
					@submit=${(e: Event) => {
						e.preventDefault();
						if (!this.entwurf.some((s) => s.visible !== false)) {
							this.fehler = TEXTE.alleUnsichtbar;
							return this.zeichneDialog();
						}
						this.t.spalten(this.entwurf);
						this.dialog!.close();
					}}
				>
					${this.entwurf.map((s, i) => {
						const hoch = s.sortable !== false && i > 0;
						const runter = s.sortable !== false && i < this.entwurf.length - 1;
						return html`<div class="ts-spalte">
							<input type="checkbox" aria-label=${TEXTE.ausblenden(s.label, s.hidable !== false)} .checked=${s.visible !== false} ?disabled=${s.hidable === false} @change=${(e: Event) => aendere(s.key, { visible: (e.target as HTMLInputElement).checked })} />
							<span>${s.label}</span>
							<input type="number" min="1" aria-label=${TEXTE.breite(s.label)} .value=${String(s.width ?? '')} ?disabled=${s.resizable === false} @input=${(e: Event) => aendere(s.key, { width: Number((e.target as HTMLInputElement).value) || undefined })} />
							<button type="button" class="vu-knopf" aria-label=${TEXTE.verschieben(s.label, true, hoch)} ?disabled=${!hoch} @click=${() => schiebe(i, -1)}><span aria-hidden="true">↑</span></button>
							<button type="button" class="vu-knopf" aria-label=${TEXTE.verschieben(s.label, false, runter)} ?disabled=${!runter} @click=${() => schiebe(i, 1)}><span aria-hidden="true">↓</span></button>
						</div>`;
					})}
					<button type="button" class="vu-knopf" @click=${() => this.dialog!.close()}>${TEXTE.abbrechen}</button>
					<button type="submit" class="vu-knopf">${TEXTE.uebernehmen}</button>
				</form>`,
			this.formular,
		);
	}

	private zeichne() {
		const p = this.werte!;
		const t = this.t;
		const a = ansicht(p, this.stand);
		const titel = klartext(p.label);
		const wo = positionen(p, a);
		this.geladen ||= !!p.loading;
		let rahmen = this.querySelector<HTMLElement>(':scope > .ts');
		if (!rahmen) rahmen = this.appendChild(document.createElement('div'));
		rahmen.className = `ts${p.variant ? ` ts--${p.variant}` : ''}`;
		const blaettern = (oben: boolean) => html`<fink-lion-pagination .p=${blaetterEigenschaften(p, this.stand, t, titel, oben)}></fink-lion-pagination>`;
		const zellen = (z: Zeile) => a.spalten.map((s, i) => (i === 0 ? html`<th scope="row" style="text-align:${s.textAlign ?? ''};min-width:${s.stil.minWidth ?? ''}">${z[s.key]}</th>` : html`<td style="text-align:${s.textAlign ?? ''};min-width:${s.stil.minWidth ?? ''}">${z[s.key]}</td>`));
		const feld = (z: Zeile) => {
			const k = schluessel(p, z);
			return html`<td><label class="ts-wahl"><input type=${p.selection!.multiple === false ? 'radio' : 'checkbox'} name="auswahl" aria-label=${p.selection!.label(z)} .checked=${this.stand.wahl.includes(k)} ?disabled=${a.gesperrt.has(k)} @change=${(e: Event) => t.waehleZeile(k, (e.target as HTMLInputElement).checked)} /></label></td>`;
		};
		render(
			html`${p.hasSettingsMenu ? html`<button type="button" class="vu-knopf" aria-label=${TEXTE.einstellungen} @click=${() => this.oeffne()}><span aria-hidden="true">⚙</span></button>` : nothing}
				${wo.oben ? blaettern(true) : nothing}
				<div class="ts-rollen" aria-busy=${p.loading ? 'true' : nothing} @keydown=${(e: KeyboardEvent) => pfeilZwischenFeldern(e, e.currentTarget as Element)}>
					<table aria-labelledby=${p.ariaLabelledby ?? nothing}>
						${p.ariaLabelledby ? nothing : html`<caption>${titel}</caption>`}
						<thead>
							<tr>
								${p.selection
									? html`<th scope="col">
											<span class="vu-nurlesen">${TEXTE.auswahl}</span>
											${p.selection.multiple !== false
												? html`<label class="ts-wahl"><input type="checkbox" name="auswahl" aria-label=${a.alle === 'alle' ? TEXTE.keine : a.alle === 'teil' ? TEXTE.teilweise : TEXTE.alle} .checked=${a.alle === 'alle'} .indeterminate=${a.alle === 'teil'} @change=${(e: Event) => t.waehleAlle((e.target as HTMLInputElement).checked)} /></label>`
												: nothing}
										</th>`
									: nothing}
								${a.spalten.map(
									(s) => html`<th scope="col" style="text-align:${s.textAlign ?? ''};min-width:${s.stil.minWidth ?? ''}" aria-sort=${s.ariaSort ?? nothing}>
										${s.sortierbar
											? html`<button type="button" class="ts-sort" aria-description=${s.beschreibung} @click=${() => t.sortiere(s.key)}>${s.label}<span aria-hidden="true"> ${s.symbol}</span>${s.prio ? html`<span aria-hidden="true">${s.prio}</span>` : nothing}</button>`
											: s.label}
									</th>`,
								)}
							</tr>
						</thead>
						<tbody>
							${a.zeilen.map((z) => html`<tr>${p.selection ? feld(z) : nothing}${zellen(z)}</tr>`)}
							${a.zeilen.length ? nothing : html`<tr><td colspan=${a.spalten.length + (p.selection ? 1 : 0)}>${TEXTE.leer}</td></tr>`}
						</tbody>
						${p.dataFoot ? html`<tfoot>${p.dataFoot.map((z) => html`<tr>${p.selection ? html`<td></td>` : nothing}${zellen(z)}</tr>`)}</tfoot>` : nothing}
					</table>
				</div>
				${wo.unten ? blaettern(false) : nothing}
				<span class="vu-nurlesen" role="status">${p.loading ? TEXTE.laedt(titel) : this.geladen ? TEXTE.geladen(titel) : ''}</span>`,
			rahmen,
		);
		fixiere(rahmen.querySelector('.ts-rollen'), p.fixedCols, !!p.selection);
	}
}

customElements.define('fink-lion-table-stateful', FinkLionTabelle);

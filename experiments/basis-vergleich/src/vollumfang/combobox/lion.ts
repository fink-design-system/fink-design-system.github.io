/**
 * Combobox auf Lion: lion-combobox mit lion-option, dazu dieselben Feldteile wie beim Textfeld (Meldung,
 * Symbole, Popover, Tooltip). Eigene Knöpfe zum Leeren und Aufklappen, da lion-combobox keine hat.
 */
import { html, nothing, render } from 'lit';
import { LionCombobox } from '@lion/ui/combobox.js';
import { LionOption } from '@lion/ui/listbox.js';
import { MitTextfeld } from '../input-text/lion';
import { TEXTE, fundstelle, type Eigenschaften } from './logik';
import '../basis/basis.css';
import './stil.css';

if (!customElements.get('lion-option')) customElements.define('lion-option', LionOption);

export class FinkLionCombobox extends MitTextfeld(LionCombobox) {
	mitDatalist = false;
	private bedient = false;
	/** Getippte Anfrage; nach Auswahl und beim Setzen eines Werts leer, dann zeigt die Liste alles. */
	private anfrage = '';

	constructor() {
		super();
		this.autocomplete = 'list';
		this.requireOptionMatch = false;
		this.showAllOnEmpty = true;
		this.selectionFollowsFocus = false;
		this._ariaVersion = '1.0';
		// Auswahl aus der Liste ändert das Feld ohne input-Ereignis.
		this.addEventListener('model-value-changed', () => queueMicrotask(() => this.uebernehme()));
		this.addEventListener('input', () => (this.anfrage = (this._inputNode as HTMLInputElement).value), { capture: true });
		// Pos1 und Ende bewegen wie bei kol-combobox die Hervorhebung, nicht die Schreibmarke.
		this.addEventListener('keydown', (ev: KeyboardEvent) => {
			if (!this.opened || (ev.key !== 'Home' && ev.key !== 'End')) return;
			ev.preventDefault();
			const sichtbare = [...this.formElements.keys()].filter((i) => !this.formElements[i].hasAttribute('aria-hidden'));
			this.activeIndex = sichtbare.at(ev.key === 'Home' ? 0 : -1) ?? -1;
		});
	}

	get slots() {
		return { ...super.slots, listbox: () => Object.assign(document.createElement('div'), { className: 'cb-liste cb-flaeche' }) };
	}

	private uebernehme() {
		const feld = this._inputNode as HTMLInputElement;
		if (!this.bedient || feld.value === this.wert) return;
		const ev = new Event('change');
		this.anfrage = '';
		this.eingabe(ev, feld.value);
		(this.p as Eigenschaften).on?.onChange?.(ev, feld.value);
	}

	private setzeWert(wert: string) {
		const feld = this._inputNode as HTMLInputElement;
		this.checkedIndex = -1;
		this.anfrage = '';
		feld.value = wert;
	}

	zusatzKnoepfe() {
		const p = this.p as Eigenschaften;
		if (p.disabled) return nothing;
		return html`${(p.hasClearButton ?? true) && this.wert
				? html`<button
						type="button"
						class="vu-knopf"
						aria-label=${TEXTE.entfernen}
						data-tipp=${TEXTE.entfernen}
						@click=${() => {
							this.bedient = true;
							this.setzeWert('');
							this.uebernehme();
							this._inputNode.focus();
						}}
					>
						<span aria-hidden="true">✕</span>
					</button>`
				: nothing}<button
				type="button"
				class="vu-knopf"
				tabindex="-1"
				aria-label=${TEXTE.zeigen}
				aria-expanded=${String(!!this.opened)}
				@click=${() => {
					this._inputNode.focus();
					this.opened = !this.opened;
				}}
			>
				<span aria-hidden="true">▾</span>
			</button>`;
	}

	// Die Liste öffnet erst auf Bedienung, nicht schon beim Setzen eines Werts, und nicht bei genau dem einzigen Treffer.
	_showOverlayCondition(options: { lastKey?: string }) {
		const feld = this._inputNode as HTMLInputElement;
		const q = this.anfrage.trim().toLowerCase();
		const treffer = (this.p as Eigenschaften).suggestions.filter((v) => v.toLowerCase().includes(q));
		if (!treffer.length || (treffer.length === 1 && treffer[0] === feld.value)) return false;
		return super._showOverlayCondition(options);
	}

	// Escape schließt nur; lion-combobox würde zusätzlich das Feld leeren.
	_listboxOnKeyDown(ev: KeyboardEvent) {
		if (ev.key === 'Escape') this.opened = false;
		else {
			this.bedient = true;
			super._listboxOnKeyDown(ev);
		}
	}

	_listboxOnClick(ev: MouseEvent) {
		this.bedient = true;
		super._listboxOnClick(ev);
	}

	// Die Vorschläge, hervorgehoben an der Fundstelle, sind lion-option-Elemente.
	matchCondition(option: { choiceValue: string }) {
		return option.choiceValue.toLowerCase().includes(this.anfrage.trim().toLowerCase());
	}

	_onFilterMatch(option: HTMLElement & { choiceValue: string }) {
		const [vor, treffer, nach] = fundstelle(option.choiceValue, this.anfrage);
		render(html`${vor}${treffer ? html`<mark>${treffer}</mark>` : nothing}${nach}`, option.querySelector('span')!);
		option.removeAttribute('aria-hidden');
		option.style.display = '';
	}

	_onFilterUnmatch(option: HTMLElement) {
		option.setAttribute('aria-hidden', 'true');
		option.style.display = 'none';
	}

	updated(changed: Map<string, unknown>) {
		super.updated(changed);
		const feld = this._inputNode as HTMLInputElement;
		const p = this.p as Eigenschaften;
		if (changed.has('p')) {
			const liste = this._listboxNode as HTMLElement;
			if (liste.dataset.stand !== p.suggestions.join('|')) {
				liste.dataset.stand = p.suggestions.join('|');
				liste.replaceChildren(
					...p.suggestions.map((v) => {
						const o = Object.assign(document.createElement('lion-option'), { choiceValue: v, className: 'cb-option' });
						render(html`${v}`, o.appendChild(document.createElement('span')));
						return o;
					}),
				);
			}
			if (feld.value !== this.wert) this.setzeWert(this.wert);
		}
		if (changed.has('opened')) this.requestUpdate();
	}
}

customElements.define('fink-lion-combobox', FinkLionCombobox as unknown as CustomElementConstructor);

/** Kontrollkästchen auf Lion: lion-checkbox; Zeichen, Meldung, Hinweis und Popover selbst. */
import { html, nothing, render } from 'lit';
import '@lion/ui/define/lion-checkbox.js';
import { aria, attribute, klassen, modellwert, sendeMitEnter, zeichen, type Eigenschaften } from './logik';
import { TEXTE, ereignisse, gleicheAb, klartext, kuerzel, meldungsZeichen, methoden } from '../input-text/logik';
import { setzeAttribute } from '../button/logik';
import { tipp } from '../basis/tipp-lion';
import '../input-text/stil.css';
import './stil.css';

let nummer = 0;
type Lion = HTMLElement & { checked: boolean; disabled: boolean; updateComplete: Promise<unknown>; _inputNode: HTMLInputElement };

export class FinkLionKaestchen extends HTMLElement {
	private werte: Eigenschaften = { label: '' };
	private alt?: Eigenschaften;
	private readonly kennung = `cb-lion-${++nummer}`;
	private readonly kasten = document.createElement('lion-checkbox') as Lion;
	private readonly beschriftung = Object.assign(document.createElement('label'), { slot: 'label' });
	private readonly zeichenEl = document.createElement('span');
	private readonly info = document.createElement('span');
	private readonly fuss = document.createElement('div');
	private an = false;
	private halb = false;
	private beruehrt = false;
	private imFokus = false;
	private frei: ChildNode[] = [];
	private readonly methoden = methoden(() => this.kasten._inputNode);
	getValue = () => modellwert(this.werte, this.an);
	getValidity = this.methoden.getValidity;
	focus = () => this.kasten._inputNode.focus();
	click = () => this.kasten._inputNode.click();

	set p(werte: Eigenschaften) {
		this.werte = werte;
		if (this.alt?.checked !== werte.checked || !this.alt) this.an = !!werte.checked;
		if (this.alt?.indeterminate !== werte.indeterminate || !this.alt) this.halb = !!werte.indeterminate;
		if (this.alt?.touched !== werte.touched || !this.alt) this.beruehrt = !!werte.touched;
		this.alt = werte;
		if (this.isConnected) this.zeichne();
	}

	async connectedCallback() {
		if (this.kasten.isConnected) return void this.zeichne();
		this.frei = [...this.childNodes];
		this.kasten.append(this.beschriftung);
		const zeile = Object.assign(document.createElement('div'), { className: 'cb-zeile' });
		this.zeichenEl.setAttribute('aria-hidden', 'true');
		zeile.append(this.zeichenEl, this.kasten, this.info);
		this.replaceChildren(zeile, this.fuss);
		await this.kasten.updateComplete;
		const feld = this.kasten._inputNode;
		const e = ereignisse(
			() => this,
			() => this.werte as any,
			() => ((this.beruehrt = true), this.zeichne()),
			(im) => ((this.imFokus = im), this.zeichne()),
		);
		feld.addEventListener('focus', (ev) => e.focus(ev));
		feld.addEventListener('blur', (ev) => e.blur(ev));
		feld.addEventListener('click', (ev) => this.werte.on?.onClick?.(ev));
		feld.addEventListener('keydown', (ev) => (this.werte.on?.onKeyDown?.(ev), sendeMitEnter(ev)));
		feld.addEventListener('change', (ev) => {
			this.an = feld.checked;
			this.halb = false;
			this.werte.on?.onInput?.(ev, this.getValue());
			this.werte.on?.onChange?.(ev, this.getValue());
			this.zeichne();
		});
		tipp(
			feld,
			() =>
				this.werte.hideLabel && this.werte.label !== ''
					? [klartext(this.werte.label), this.werte.accessKey || this.werte.shortKey].filter(Boolean).join(' ')
					: undefined,
			() => this.werte.tooltipAlign ?? 'top',
		);
		this.zeichne();
	}

	private async zeichne() {
		const p = this.werte;
		const feld = this.kasten._inputNode;
		if (!feld) return;
		const id = this.kennung;
		const a = aria(id, p, this.beruehrt);
		this.className = klassen(p, this.an, this.halb, a.m?._type);
		const k = kuerzel(klartext(p.label), p as any);
		render(
			p.label === ''
				? this.frei
				: typeof p.label === 'string'
					? html`<span
							>${k.vor}${k.marke ? html`<u>${k.marke}</u>` : nothing}${k.nach}${k.anhang ? html`<kbd aria-hidden="true">${k.anhang}</kbd>` : nothing}</span
						>`
					: p.label.map((s) => html`<span lang=${s.lang ?? nothing}>${s.text}</span>`),
			this.beschriftung,
		);
		this.beschriftung.className = p.hideLabel ? 'tf-nurlesen' : 'cb-text';
		const s = zeichen(p, this.an, this.halb);
		this.zeichenEl.className = `cb-zeichen ${s.klasse}`;
		this.zeichenEl.textContent = s.text;
		render(
			p.infoPopover && p.label !== ''
				? html`<button type="button" class="tf-knopf" popovertarget="${id}-info" aria-label=${p.infoPopover._label}>
							<i class="tf-symbol ${p.infoPopover._icons ?? ''}" aria-hidden="true">ⓘ</i>
						</button>
						<div id="${id}-info" class="tf-popover" popover role="dialog" aria-label=${p.infoPopover._label}>${p.infoPopover._content}</div>`
				: nothing,
			this.info,
		);
		render(
			html`${
				a.m
					? html`<div
							role=${!p.hideMsg && (a.m._alert ?? (this.beruehrt && !this.imFokus)) ? 'alert' : nothing}
							class=${p.hideMsg ? 'tf-nurlesen' : `tf-meldung tf-meldung--${a.m._type}`}
						>
							<span aria-hidden="true">${meldungsZeichen(a.m._type)} </span><span class="tf-nurlesen">${TEXTE.imFeld(klartext(p.label))}</span
							><span id="${id}-msg">${a.m._description}</span>
						</div>`
					: nothing
			}${p.hint ? html`<span id="${id}-hint" class="tf-hinweis">${p.hint}</span>` : nothing}`,
			this.fuss,
		);
		this.kasten.disabled = !!p.disabled;
		this.kasten.checked = this.an;
		await this.kasten.updateComplete;
		feld.checked = this.an;
		feld.indeterminate = this.halb;
		feld.required = !!p.required;
		setzeAttribute(feld, attribute(id, p, this.beruehrt, klartext(p.label)));
		if (p.hideLabel) feld.removeAttribute('aria-labelledby');
		gleicheAb(p.syncValueBySelector, String(this.getValue() ?? ''));
	}
}

customElements.define('fink-lion-input-checkbox', FinkLionKaestchen);

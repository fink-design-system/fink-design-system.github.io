/**
 * Textfeld auf Lion: lion-input. Lion hat weder Tooltip noch Popover, die zu einem Eingabefeld passen; der
 * Tooltip ist selbst gebaut, das Popover nutzt das native popover-Attribut.
 */
import { html, nothing, render } from 'lit';
import { LionInput } from '@lion/ui/input.js';
import { TEXTE, Zaehler, aria, eingabeAttribute, ereignisse, gleicheAb, klartext, kuerzel, meldungsZeichen, methoden, sichtbarerZaehler, symbol, type Ausrichtung, type Eigenschaften } from './logik';
import { tipp } from '../basis/tipp-lion';
import './stil.css';

let nummer = 0;

export const MitTextfeld = (Basis: any): any =>
	class extends Basis {
	/** Zusätzliche Knöpfe hinter dem Feld und die native Vorschlagsliste; eine Combobox ersetzt beides. */
	zusatzKnoepfe(): unknown {
		return nothing;
	}
	mitDatalist = true;

	static get properties() {
		return { ...super.properties, p: { attribute: false }, beruehrt: { state: true }, imFokus: { state: true }, wert: { state: true } };
	}

	declare p: Eigenschaften;
	declare beruehrt: boolean;
	declare imFokus: boolean;
	declare wert: string;

	private readonly kennung = `tf-lion-${++nummer}`;
	private readonly zaehler = new Zaehler();
	private readonly methoden = methoden(() => this._inputNode as HTMLInputElement);
	private readonly e = ereignisse(
		() => this as unknown as Element,
		() => this.p,
		() => (this.beruehrt = true),
		(im) => (this.imFokus = im),
	);
	getValue = this.methoden.getValue;
	getValidity = this.methoden.getValidity;
	setSelectionStart = this.methoden.setSelectionStart;
	setSelectionRange = this.methoden.setSelectionRange;
	setRangeText = this.methoden.setRangeText;
	focus = (optionen?: FocusOptions) => this.methoden.focus(optionen);
	click = () => this.methoden.click();

	constructor() {
		super();
		this.p = { label: '' };
		this.wert = '';
		this.beruehrt = false;
		this.imFokus = false;
	}

	firstUpdated(changed: Map<string, unknown>) {
		super.firstUpdated(changed);
		const feld = this._inputNode as HTMLInputElement;
		feld.addEventListener('focus', (ev) => {
			this.e.focus(ev);
			this.zaehler.erneut(this.p, feld.value);
		});
		// Verlassen des ganzen Bausteins, auch von einem seiner Knöpfe aus.
		// Lion meldet focusout zusätzlich am Baustein selbst, ohne Ziel; das zählt nicht.
		this.addEventListener('focusout', (ev: FocusEvent) => ev.target !== (this as unknown as EventTarget) && this.e.blur(ev), { capture: true });
		feld.addEventListener('click', (ev) => this.p.on?.onClick?.(ev));
		feld.addEventListener('change', (ev) => this.p.on?.onChange?.(ev, feld.value));
		feld.addEventListener('input', (ev) => this.eingabe(ev, feld.value));
		feld.addEventListener('keydown', (ev) => {
			this.p.on?.onKeyDown?.(ev);
			const { maxLength, maxLengthBehavior } = this.p;
			if (maxLength !== undefined && maxLengthBehavior !== 'soft' && feld.value.length >= maxLength && ev.key.length === 1 && !ev.ctrlKey && !ev.metaKey && !ev.altKey)
				this.zaehler.erneut(this.p, feld.value);
		});
		tipp(
			feld,
			() => (this.p.hideLabel && this.p.label !== '' ? [klartext(this.p.label), this.p.accessKey || this.p.shortKey].filter(Boolean).join(' ') : undefined),
			() => this.p.tooltipAlign ?? 'top',
		);
	}

	eingabe(ev: Event, neu: string) {
		this.wert = neu;
		this.p.on?.onInput?.(ev, neu);
	}

	private leeren = () => {
		const feld = this._inputNode as HTMLInputElement;
		this.modelValue = '';
		feld.value = '';
		const ev = new Event('input');
		Object.defineProperty(ev, 'target', { value: feld });
		this.eingabe(ev, '');
		this.p.on?.onChange?.(ev, '');
		feld.focus();
	};

	willUpdate(changed: Map<string, unknown>) {
		super.willUpdate(changed);
		if (!changed.has('p')) return;
		const alt = changed.get('p') as Eigenschaften | undefined;
		if (!alt?.label || alt.value !== this.p.value) {
			this.wert = this.p.value ?? '';
			this.modelValue = this.wert;
		}
		if (alt?.touched !== this.p.touched) this.beruehrt = !!this.p.touched;
	}

	updated(changed: Map<string, unknown>) {
		super.updated(changed);
		const p = this.p;
		const feld = this._inputNode as HTMLInputElement;
		const a = aria(this.kennung, p, this.beruehrt);
		for (const [name, wert] of Object.entries(eingabeAttribute(this.kennung, p, this.beruehrt))) {
			if (wert === undefined || wert === false) feld.removeAttribute(name);
			else feld.setAttribute(name, wert === true ? '' : String(wert));
		}
		// Lion setzt aria-labelledby; bei verborgener Beschriftung gilt aria-label.
		if (p.hideLabel) feld.removeAttribute('aria-labelledby');
		feld.classList.add('tf-eingabe');
		feld.readOnly = !!p.readOnly;
		if (p.spellCheck !== undefined) feld.spellcheck = p.spellCheck;
		if (p.suggestions?.length && this.mitDatalist) feld.setAttribute('list', `${this.kennung}-list`);
		else feld.removeAttribute('list');
		this.className = ['tf', p.required && 'tf--pflicht', p.variant && `tf--${p.variant}`, p.hideLabel && 'tf--ohne-label', a.m && `tf--${a.m._type}`].filter(Boolean).join(' ');
		this.zeichne();
		gleicheAb(p.syncValueBySelector, this.wert);
		this.zaehler.sichtbar = this.querySelector('.tf-zaehler');
		this.zaehler.ansage = this.querySelector('[aria-live]');
		this.zaehler.zeige(p, this.wert, changed.has('p'));
	}

	/** Alles außer dem Eingabefeld liegt in eigenen Behältern im Licht-DOM, je einer je Lion-Slot. */
	private behaelter(slot: string) {
		let el: HTMLElement | null = this.querySelector(`:scope > [data-tf="${slot}"]`);
		if (!el) {
			el = document.createElement('div');
			el.dataset.tf = slot;
			el.slot = slot;
			this.appendChild(el);
		}
		return el;
	}

	private symbolTeil(seite: 'left' | 'right') {
		const s = symbol(this.p.icons, seite);
		return s
			? html`<i class="tf-symbol ${s.icon}" style=${Object.entries(s.style ?? {}).map(([k, v]) => `${k}:${v}`).join(';')} role=${s.label ? 'img' : nothing} aria-label=${s.label ?? nothing} aria-hidden=${s.label ? nothing : 'true'}></i>`
			: nothing;
	}

	private knopf(text: string, icons: string | undefined, ohneText: boolean, disabled: boolean | undefined, onClick?: (e: Event) => void) {
		return html`<button type="button" class="tf-knopf" ?disabled=${disabled} aria-label=${ohneText ? text : nothing} data-tipp=${ohneText ? text : nothing} @click=${onClick}>
			${icons ? html`<i class="tf-symbol ${icons}" aria-hidden="true"></i>` : nothing}${ohneText ? (icons ? nothing : html`<span aria-hidden="true">✕</span>`) : text}
		</button>`;
	}

	private labelTeil() {
		const p = this.p;
		if (typeof p.label !== 'string') return p.label.map((s) => html`<span lang=${s.lang ?? nothing}>${s.text}</span>`);
		const k = kuerzel(p.label, p);
		return html`<span>${k.vor}${k.marke ? html`<u>${k.marke}</u>` : nothing}${k.nach}${k.anhang ? html`<kbd aria-hidden="true">${k.anhang}</kbd>` : nothing}</span>`;
	}

	private zeichne() {
		const p = this.p;
		const id = this.kennung;
		const a = aria(id, p, this.beruehrt);
		const label = this.querySelector(':scope > [slot="label"]');
		// Beschriftung: bei freiem Inhalt bleibt das mitgegebene Element, sonst wird es gefüllt.
		if (label && p.label !== '') {
			render(html`${this.labelTeil()}${p.readOnly ? html`<span aria-hidden="true"> (${TEXTE.schreibgeschuetzt})</span>` : nothing}`, label as HTMLElement);
		}
		render(
			p.infoPopover && p.label !== ''
				? html`<button type="button" class="tf-knopf" popovertarget="${id}-info" aria-label=${p.infoPopover._label}><i class="tf-symbol ${p.infoPopover._icons ?? ''}" aria-hidden="true">ⓘ</i></button>
						<div id="${id}-info" class="tf-popover" popover role="dialog" aria-label=${p.infoPopover._label}>${p.infoPopover._content}</div>`
				: nothing,
			this.behaelter('before'),
		);
		render(this.symbolTeil('left'), this.behaelter('prefix'));
		const s = p.smartButton;
		render(
			html`${s ? this.knopf(s._label, s._icons, s._hideLabel !== false, s._disabled ?? p.disabled, s._on?.onClick) : nothing}${this.symbolTeil('right')}${p.type === 'search' && !p.disabled && !p.readOnly && this.wert
				? this.knopf(TEXTE.leeren, undefined, true, false, this.leeren)
				: nothing}${this.zusatzKnoepfe()}`,
			this.behaelter('suffix'),
		);
		render(
			html`${sichtbarerZaehler(p) ? html`<div><span aria-hidden="true" class="tf-zaehler"></span><span aria-live="polite" class="tf-nurlesen"></span></div>` : nothing}
			${a.m
				? html`<div role=${!p.hideMsg && (a.m._alert ?? (this.beruehrt && !this.imFokus)) ? 'alert' : nothing} class=${p.hideMsg ? 'tf-nurlesen' : `tf-meldung tf-meldung--${a.m._type}`}>
						<span aria-hidden="true">${meldungsZeichen(a.m._type)} </span><span class="tf-nurlesen">${TEXTE.imFeld(klartext(p.label))}</span><span id="${id}-msg">${a.m._description}</span>
					</div>`
				: nothing}
			${p.hint ? html`<span id="${id}-hint" class="tf-hinweis">${p.hint}</span>` : nothing}
			${a.grenzeHinweis ? html`<span id="${id}-grenze" class="tf-nurlesen">${TEXTE.grenze(p.maxLength!)}</span>` : nothing}
			${p.suggestions?.length && this.mitDatalist ? html`<datalist id="${id}-list">${p.suggestions.map((v) => html`<option value=${v}></option>`)}</datalist>` : nothing}`,
			this.behaelter('after'),
		);
		for (const knopf of this.querySelectorAll('[data-tipp]:not([data-tipp-da])') as NodeListOf<HTMLElement>) {
			knopf.dataset.tippDa = '';
			tipp(
				knopf,
				() => knopf.dataset.tipp,
				() => 'top',
			);
		}
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		this.zaehler.ende();
	}
};

export class FinkLionTextfeld extends MitTextfeld(LionInput) {}
customElements.define('fink-lion-textfeld', FinkLionTextfeld as unknown as CustomElementConstructor);

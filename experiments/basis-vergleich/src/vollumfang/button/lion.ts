/** Knopf auf Lion: lion-button-submit (deckt button, submit und reset über das Attribut type ab). */
import { html, nothing, render } from 'lit';
import '@lion/ui/define/lion-button-submit.js';
import { attribute, klassen, marke, setzeAttribute, symbole, tippText, type Eigenschaften } from './logik';
import { gleicheAb } from '../input-text/logik';
import { tipp } from '../basis/tipp-lion';
import '../basis/basis.css';
import './stil.css';

let nummer = 0;

export class FinkLionKnopf extends HTMLElement {
	private werte: Eigenschaften = { label: '' };
	private readonly kennung = `bt-lion-${++nummer}`;
	private readonly knopf = document.createElement('lion-button-submit') as HTMLElement & { disabled: boolean; type: string };
	private readonly beschreibung = Object.assign(document.createElement('span'), { id: `${this.kennung}-text`, className: 'vu-nurlesen' });
	private frei?: ChildNode[];
	getValue = () => this.werte.value;
	focus = () => this.knopf.focus();
	click = () => this.knopf.click();

	set p(werte: Eigenschaften) {
		this.werte = werte;
		if (this.isConnected) this.zeichne();
	}

	connectedCallback() {
		if (!this.knopf.isConnected) {
			this.frei = [...this.childNodes];
			this.knopf.className = 'bt-knopf';
			this.knopf.addEventListener('click', (e) => {
				// Wie bei KoliBri: submit und reset wirken nur auf das Formular.
				if ((this.werte.type ?? 'button') !== 'button') return;
				gleicheAb(this.werte.syncValueBySelector, String(this.werte.value ?? ''));
				this.werte.on?.onClick?.(e, this.werte.value);
			});
			this.knopf.addEventListener('mousedown', (e) => this.werte.on?.onMouseDown?.(e));
			tipp(
				this.knopf,
				() => tippText(this.werte),
				() => this.werte.tooltipAlign ?? 'top',
			);
			this.replaceChildren(this.knopf, this.beschreibung);
		}
		this.zeichne();
	}

	private zeichne() {
		const p = this.werte;
		const s = symbole(p.icons);
		const zeichen = (seite: keyof typeof s) =>
			s[seite]
				? html`<i
						class="bt-symbol bt-symbol--${seite} ${s[seite]!.icon}"
						style=${Object.entries(s[seite]!.style ?? {})
							.map(([k, v]) => `${k}:${v}`)
							.join(';')}
						role=${s[seite]!.label ? 'img' : nothing}
						aria-label=${s[seite]!.label ?? nothing}
						aria-hidden=${s[seite]!.label ? nothing : 'true'}
					></i>`
				: nothing;
		const k = marke(p);
		const taste = p.accessKey || p.shortKey;
		this.className = klassen(p);
		render(
			html`${zeichen('top')}<span class="bt-zeile"
					>${zeichen('left')}<span class="bt-text">${p.label === '' ? this.frei : html`${k.vor}${k.marke ? html`<u>${k.marke}</u>` : nothing}${k.nach}`}</span
					>${taste && (k.anhang || p.hideLabel) ? html`<kbd class="bt-taste" aria-hidden="true">${taste}</kbd>` : nothing}${zeichen('right')}</span
				>${zeichen('bottom')}`,
			this.knopf,
		);
		const { type, role, ...rest } = attribute(p, this.beschreibung.id);
		this.knopf.type = type;
		this.knopf.disabled = !!p.disabled;
		// Lion setzt role="button" selbst; nur eine abweichende Rolle ersetzt sie.
		setzeAttribute(this.knopf, { ...rest, type, role: role ?? 'button' });
		this.beschreibung.textContent = p.ariaDescription ?? '';
	}
}

customElements.define('fink-lion-button', FinkLionKnopf);

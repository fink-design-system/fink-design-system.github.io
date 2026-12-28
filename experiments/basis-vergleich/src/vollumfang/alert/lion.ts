/** Meldung auf Lion: Lion hat keinen Baustein dafür, das ist ein eigenes Lit-Element. */
import { LitElement, html, nothing } from 'lit';
import { ARTEN, SCHLIESSEN, alarm, type Eigenschaften } from './logik';
import { knopf, stile, text, tipps, ueberschrift } from '../basis/lion';
import stil from './stil.css?inline';

export class FinkLionMeldung extends LitElement {
	static styles = stile(stil);
	static properties = { p: { attribute: false }, alarmiert: { state: true } };

	declare p: Eigenschaften;
	declare alarmiert: boolean;
	private aufraeumen?: () => void;

	constructor() {
		super();
		this.p = {};
	}

	willUpdate(changed: Map<string, unknown>) {
		if (!changed.has('p') || (changed.get('p') as Eigenschaften | undefined)?.alert === this.p.alert) return;
		this.aufraeumen?.();
		this.alarmiert = !!this.p.alert;
		this.aufraeumen = this.p.alert ? alarm(() => (this.alarmiert = false)) : undefined;
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		this.aufraeumen?.();
	}

	render() {
		const p = this.p;
		const art = p.type ?? 'default';
		return html`<div class="al al--${art} al--${p.variant ?? 'msg'}" role=${this.alarmiert ? 'alert' : nothing}>
			<span class="vu-nurlesen">${ARTEN[art][0]}</span><span class="al-zeichen" aria-hidden="true">${ARTEN[art][1]}</span>
			<div class="al-mitte">
				${p.label?.length ? ueberschrift(p.level, 'al-titel', text(p.label)) : nothing}
				<div aria-describedby=${p.label?.length ? 'titel' : nothing}><slot></slot></div>
			</div>
			${p.hasCloser ? knopf(SCHLIESSEN, '✕', () => p.on?.onClose?.(new Event('Close'))) : nothing}
		</div>`;
	}

	updated() {
		tipps(this.renderRoot);
	}
}

customElements.define('fink-lion-alert', FinkLionMeldung);

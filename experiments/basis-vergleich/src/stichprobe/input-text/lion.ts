import { css } from 'lit';
import { LionInput } from '@lion/ui/input.js';

export interface PflichtfeldMeldung {
	type: 'error';
	description: string;
}

/**
 * Pflichtfeld auf Lion: lion-input. Die Meldung kommt von der Anwendung (wie _msg bei fink-input-text); die
 * Pflicht-Kennzeichnung setzt der Baustein selbst, denn Lions Required-Validator würde seine eigenen
 * (englischen) Texte zeigen.
 *
 * Ereignisse: `model-value-changed` (detail: der Wert) und `fink-blur` nach dem Verlassen.
 */
export class FinkLionPflichtfeld extends LionInput {
	static get properties() {
		return { ...super.properties, label: String, hint: String, msg: Object };
	}

	declare label: string;
	declare hint: string;
	declare msg?: PflichtfeldMeldung;

	firstUpdated() {
		super.firstUpdated();
		this._inputNode.addEventListener('blur', () => this.dispatchEvent(new CustomEvent('fink-blur')));
		this._inputNode.setAttribute('aria-required', 'true');
	}

	willUpdate(changed: Map<string, unknown>) {
		super.willUpdate(changed);
		if (changed.has('hint')) this.helpText = this.hint;
	}

	updated(changed: Map<string, unknown>) {
		super.updated(changed);
		this._inputNode.setAttribute('aria-invalid', this.msg ? 'true' : 'false');
		// Die Meldung liegt im Licht-DOM neben dem Eingabefeld. Im Schatten-DOM fände sie die Verkettung
		// (aria-describedby) nicht, und Lions eigener Feedback-Bereich zeigt nur Texte seiner Validatoren.
		let meldung = this.querySelector<HTMLElement>('[data-meldung]');
		if (!meldung) {
			meldung = document.createElement('div');
			meldung.slot = 'feedback';
			meldung.dataset.meldung = '';
			meldung.setAttribute('role', 'alert');
			this.appendChild(meldung);
		}
		meldung.textContent = this.msg?.description ?? '';
		if (this.msg) this.addToAriaDescribedBy(meldung);
		else this.removeFromAriaDescribedBy(meldung);
	}

	static get styles() {
		return [
			...super.styles,
			css`
				:host {
					display: grid;
					gap: var(--fink-space-1);
					font-family: var(--fink-font-family);
					color: var(--fink-color-text);
				}

				[label] {
					font-weight: var(--fink-font-weight-medium);
				}

				.help-text {
					color: var(--fink-color-subtle);
					font-size: var(--fink-type-scale-sm);
				}

				.input-group__container {
					width: auto;
				}

				.input-group__input {
					min-height: 44px;
					padding: var(--fink-space-2) var(--fink-space-3);
					border: var(--fink-border-width) solid var(--fink-color-subtle);
					border-radius: var(--fink-radius-sm);
					background: var(--fink-color-light);
					color: var(--fink-color-text);
					font: inherit;
				}

				.input-group__input:focus-visible {
					outline: 3px solid var(--fink-color-primary);
					outline-offset: 2px;
				}

				::slotted([data-meldung]) {
					margin: 0;
					color: var(--fink-color-danger);
					font-weight: var(--fink-font-weight-bold);
				}

				@media (forced-colors: active) {
					.input-group__input {
						border-color: ButtonBorder;
					}

					.input-group__input:focus-visible {
						outline-color: Highlight;
					}
				}
			`,
		];
	}
}

customElements.define('fink-lion-pflichtfeld', FinkLionPflichtfeld);

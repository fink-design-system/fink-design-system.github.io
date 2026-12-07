import { css } from 'lit';
import { LionDialog } from '@lion/ui/dialog.js';
import { withModalDialogConfig } from '@lion/ui/overlays.js';

/**
 * Modaler Dialog auf Lion: lion-dialog mit seinem Overlay-System (Slots invoker und content). Escape schließt
 * (hidesOnEsc), ein Klick daneben nicht (hidesOnOutsideClick). Öffnen und Schließen laufen über show() und
 * hide() wie bei kol-dialog. Das Schließen meldet der Baustein als `fink-geschlossen`.
 *
 * Vier Dinge, die kol-dialog mitbringt, stellt Lion nicht bereit; sie setzt der Baustein beim Öffnen:
 * den zugänglichen Namen des Dialogs, die Kennzeichnung als modal (aria-modal), den Fokus auf das erste
 * bedienbare Element und eine saubere Dialog-Rolle. Lion schließt den Inhalt in ein natives <dialog> ein,
 * gibt diesem Rahmen aber role="none" (am dialog-Element nicht erlaubt — axe: aria-allowed-role) und legt die
 * Dialog-Rolle stattdessen auf den Inhaltsknoten. Der Baustein dreht das um: der Rahmen ist der Dialog, der
 * Inhalt trägt keine Rolle — wie bei kol-dialog.
 */
export class FinkLionDialog extends LionDialog {
	static get properties() {
		return { ...super.properties, label: String };
	}

	declare label: string;

	_defineOverlayConfig() {
		return { ...withModalDialogConfig(), hidesOnEsc: true, hidesOnOutsideClick: false };
	}

	updated(changed: Map<string, unknown>) {
		super.updated(changed);
		if (!changed.has('opened')) return;
		const inhalt = this.querySelector<HTMLElement>('[slot="content"]');
		if (this.opened) {
			const rahmen = this.shadowRoot?.querySelector<HTMLDialogElement>('dialog');
			inhalt?.removeAttribute('role');
			rahmen?.removeAttribute('role');
			rahmen?.setAttribute('aria-label', this.label);
			rahmen?.setAttribute('aria-modal', 'true');
			inhalt?.querySelector<HTMLElement>('button')?.focus();
		} else if (changed.get('opened') === true) {
			this.dispatchEvent(new CustomEvent('fink-geschlossen'));
		}
	}

	static get styles() {
		// LionDialog liefert keine eigenen Stile; die Form nimmt auch eine einzelne Vorlage an.
		const basis = super.styles;
		return [
			...(Array.isArray(basis) ? basis : [basis].filter(Boolean)),
			css`
				::slotted([slot='content']) {
					max-width: min(28rem, calc(100vw - 2rem));
					padding: var(--fink-space-5);
					border-radius: var(--fink-radius-lg);
					background: var(--fink-color-light);
					box-shadow: var(--fink-elevation-3);
					font-family: var(--fink-font-family);
					color: var(--fink-color-text);
				}

				@media (forced-colors: active) {
					::slotted([slot='content']) {
						border: 2px solid CanvasText;
					}
				}
			`,
		];
	}
}

customElements.define('fink-lion-dialog', FinkLionDialog);

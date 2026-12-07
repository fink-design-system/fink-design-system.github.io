import { css, html, LitElement } from 'lit';
import '@lion/ui/define/lion-tabs.js';

export interface TabReiter {
	label: string;
	disabled?: boolean;
}

/**
 * Tabs auf Lion: lion-tabs mit lion-tab und lion-tab-panel. Die Auswahl wird als `select`-Ereignis (detail:
 * der Index) gemeldet. Die Inhaltsflächen steckt die Anwendung in die Slots panel-0, panel-1, …
 *
 * Drei Dinge stellt lion-tabs nicht bereit, die kol-tabs mitbringt; sie setzt der Baustein selbst:
 * die Beschriftung der Reiterliste, die Zugriffsmeldung des deaktivierten Reiters (aria-disabled) und seinen
 * Schutz gegen die Maus (Lion prüft „disabled" nur bei der Tastaturführung).
 */
export class FinkLionTabs extends LitElement {
	static get properties() {
		return { label: String, tabs: Array };
	}

	declare label: string;
	declare tabs: TabReiter[];

	async firstUpdated() {
		// Die Reiterliste liegt im Schatten-DOM von lion-tabs; sie existiert erst nach dessen erstem Rendern.
		const tabs = this.renderRoot.querySelector('lion-tabs');
		await tabs?.updateComplete;
		tabs?.shadowRoot?.querySelector('[role="tablist"]')?.setAttribute('aria-label', this.label);
		// Der Klick auf den deaktivierten Reiter darf lion-tabs nicht erreichen.
		tabs?.addEventListener(
			'click',
			(event) => {
				const reiter = (event.target as Element).closest('lion-tab');
				if (reiter?.hasAttribute('disabled')) {
					event.preventDefault();
					event.stopImmediatePropagation();
				}
			},
			{ capture: true },
		);
		tabs?.addEventListener('selected-changed', () => {
			this.dispatchEvent(new CustomEvent('select', { detail: (tabs as unknown as { selectedIndex: number }).selectedIndex }));
		});
	}

	render() {
		return html`
			<lion-tabs>
				${this.tabs.map((reiter) => html`<lion-tab slot="tab" ?disabled=${reiter.disabled} aria-disabled=${reiter.disabled ? 'true' : 'false'}>${reiter.label}</lion-tab>`)}
				${this.tabs.map((_, index) => html`<lion-tab-panel slot="panel"><slot name="panel-${index}"></slot></lion-tab-panel>`)}
			</lion-tabs>
		`;
	}

	static get styles() {
		return css`
			:host {
				display: block;
				font-family: var(--fink-font-family);
				color: var(--fink-color-text);
			}

			/* Lions Reiterliste bricht nicht um (feste flex-Zeile in ihrem Schatten-DOM): bei schmalen Seiten scrollet der Baustein in sich, wie es kol-tabs tut. */
			lion-tabs {
				display: block;
				overflow-x: auto;
			}

			lion-tab {
				min-height: 44px;
				padding: var(--fink-space-2) var(--fink-space-4);
				border: var(--fink-border-width) solid var(--fink-color-mute-variant);
				border-bottom: 0;
				border-radius: var(--fink-radius-sm) var(--fink-radius-sm) 0 0;
				background: var(--fink-color-mute);
				color: var(--fink-color-text);
				font: inherit;
				font-weight: var(--fink-font-weight-medium);
				cursor: pointer;
			}

			lion-tab[selected] {
				background: var(--fink-color-light);
				border-color: var(--fink-color-primary);
				color: var(--fink-color-primary);
			}

			lion-tab[disabled] {
				opacity: 0.5;
				cursor: not-allowed;
			}

			lion-tab:focus-visible {
				outline: 3px solid var(--fink-color-primary);
				outline-offset: -3px;
			}

			lion-tab-panel {
				margin: 0;
				padding: var(--fink-space-4);
				border: var(--fink-border-width) solid var(--fink-color-mute-variant);
				border-radius: 0 var(--fink-radius-md) var(--fink-radius-md);
				background: var(--fink-color-light);
				font-size: var(--fink-type-scale-sm);
			}

			@media (forced-colors: active) {
				lion-tab,
				lion-tab-panel {
					border-color: CanvasText;
				}

				lion-tab:focus-visible {
					outline-color: Highlight;
				}
			}
		`;
	}
}

customElements.define('fink-lion-tabs', FinkLionTabs);

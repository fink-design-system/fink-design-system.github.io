/**
 * Reiter auf Lion: lion-tabs. Selbst gebaut sind die Beschriftung der Liste, die Sperre gegen die Maus, die
 * Pfeiltastenführung samt manueller Aktivierung, der Knopf für neue Reiter und die
 * Ausrichtung im Schatten-DOM von lion-tabs.
 */
import { LitElement, html, nothing, unsafeCSS } from 'lit';
import { keyed } from 'lit/directives/keyed.js';
import '@lion/ui/define/lion-tabs.js';
import { NEU, gueltig, klassen, melde, pfeiltaste, type Eigenschaften } from './logik';
import { stile, tipps } from '../basis/lion';
import stil from './stil.css?inline';

type LionTabs = HTMLElement & { selectedIndex: number; updateComplete: Promise<unknown> };
const INNEN = `.tabs__tab-group { display: flex; flex-wrap: wrap; gap: var(--fink-space-1); }
:host(.tb--left), :host(.tb--right) { display: flex; gap: var(--fink-space-2); }
:host(.tb--left) .tabs__tab-group, :host(.tb--right) .tabs__tab-group { flex-direction: column; }
:host(.tb--right) .tabs__tab-group { order: 2; }
:host(.tb--bottom) { display: flex; flex-direction: column; }
:host(.tb--bottom) .tabs__tab-group { order: 2; }`;

export class FinkLionReiter extends LitElement {
	static styles = [...stile(stil), unsafeCSS('lion-tabs { min-width: 0; }')];
	static properties = { p: { attribute: false }, wahl: { state: true } };

	declare p: Eigenschaften;
	declare wahl: number;
	private kinder: Element[] = [];

	constructor() {
		super();
		this.p = { label: '', tabs: [] };
		this.wahl = 0;
	}

	private get lion() {
		return this.renderRoot.querySelector<LionTabs>('lion-tabs');
	}

	private get aktiv() {
		return this.renderRoot.querySelector<HTMLElement>('lion-tab[selected]');
	}

	focus = (optionen?: FocusOptions) => this.aktiv?.focus(optionen);
	click = () => this.aktiv?.click();

	willUpdate(changed: Map<string, unknown>) {
		if (changed.has('p') && (changed.get('p') as Eigenschaften | undefined)?.selected !== this.p.selected) this.wahl = this.p.selected ?? 0;
		if (!this.kinder.length) this.kinder = [...this.children];
		this.kinder.forEach((kind, i) => kind.setAttribute('slot', `panel-${i}`));
	}

	/** Pfeiltasten führt der Baustein selbst: lion-tabs kennt keine manuelle Aktivierung und verliert beim Neuzeichnen den Fokus. */
	private taste(e: KeyboardEvent) {
		pfeiltaste(e, this.lion!, this.shadowRoot!.activeElement, this.p.behavior === 'select-manual');
		// lion-tab ist kein natives Button-Element: Enter und Leertaste lösen die Wahl hier aus.
		if (e.type === 'keydown' && (e.key === 'Enter' || e.key === ' ')) {
			e.preventDefault();
			(this.shadowRoot!.activeElement as HTMLElement | null)?.click();
		}
	}

	private klick(e: Event) {
		if ((e.target as Element).closest('lion-tab')?.hasAttribute('disabled')) {
			e.preventDefault();
			e.stopImmediatePropagation();
		}
	}

	render() {
		const p = this.p;
		const schluessel = p.tabs.map((r) => r._label).join('|');
		return html`<div class=${klassen(p)}>
			${keyed(
				schluessel,
				html`<lion-tabs
					class="tb--${p.align ?? 'top'}"
					.selectedIndex=${gueltig(p.tabs, this.wahl)}
					@keydown=${{ handleEvent: (e: KeyboardEvent) => this.taste(e), capture: true }}
					@keyup=${{ handleEvent: (e: KeyboardEvent) => this.taste(e), capture: true }}
					@click=${{ handleEvent: (e: Event) => this.klick(e), capture: true }}
					@selected-changed=${(e: Event) => {
						const index = (e.target as LionTabs).selectedIndex;
						if (index === gueltig(p.tabs, this.wahl)) return;
						this.wahl = index;
						melde(p, e, index);
					}}
				>
					${p.tabs.map(
						(r) => html`<lion-tab slot="tab" class="tb-reiter" ?disabled=${r._disabled} aria-disabled=${r._disabled ? 'true' : 'false'} aria-label=${r._hideLabel ? r._label : nothing} data-tipp=${r._hideLabel ? r._label : nothing}>
							${r._icons ? html`<i class="tb-symbol ${r._icons}" aria-hidden="true"></i>` : nothing}${r._hideLabel ? (r._icons ? nothing : html`<span aria-hidden="true">${r._label[0]}</span>`) : r._label}
						</lion-tab>`,
					)}
					${p.tabs.map((_, i) => html`<lion-tab-panel slot="panel" class="tb-flaeche"><slot name="panel-${i}"></slot></lion-tab-panel>`)}
				</lion-tabs>`,
			)}
			${p.hasCreateButton ? html`<button type="button" class="vu-knopf" @click=${(e: Event) => p.on?.onCreate?.(e)}><span aria-hidden="true">+</span> ${NEU}</button>` : nothing}
		</div>`;
	}

	async updated() {
		const lion = this.lion;
		if (!lion) return;
		await lion.updateComplete;
		const liste = lion.shadowRoot?.querySelector('[role="tablist"]');
		liste?.setAttribute('aria-label', this.p.label);
		if (lion.shadowRoot && !lion.shadowRoot.querySelector('style[data-vu]')) lion.shadowRoot.appendChild(Object.assign(document.createElement('style'), { textContent: INNEN })).dataset.vu = '';
		tipps(this.renderRoot);
	}
}

customElements.define('fink-lion-tabs-voll', FinkLionReiter);

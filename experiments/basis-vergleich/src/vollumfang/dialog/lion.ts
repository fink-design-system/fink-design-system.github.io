/**
 * Dialog auf Lion: OverlayController mit der Vorgabe für modale Dialoge. Name, aria-modal, Rolle, Kopf mit
 * Schließen-Knopf, Escape mit onCancel und die Fokusrückgabe baut der Baustein.
 */
import { OverlayController, withModalDialogConfig } from '@lion/ui/overlays.js';
import { SCHLIESSEN, steuerung, type Eigenschaften } from './logik';
import { klartext } from '../input-text/logik';
import { tipp } from '../basis/tipp-lion';
import basis from '../basis/basis.css?inline';
import stil from './stil.css?inline';

export class FinkLionDialogVoll extends HTMLElement {
	private werte: Eigenschaften = { label: '' };
	private knoten?: HTMLDivElement;
	private rumpf = document.createElement('div');
	private overlay?: OverlayController;
	private s = steuerung(
		() => this.werte,
		(modus) => this.zeige(modus),
	);
	show = this.s.show;
	showModal = this.s.showModal;
	openModal = this.s.openModal;
	close = this.s.close;
	closeModal = this.s.closeModal;

	set p(werte: Eigenschaften) {
		this.werte = werte;
		this.zeichne();
	}

	private baue() {
		if (this.knoten) return;
		document.head.appendChild(Object.assign(document.createElement('style'), { textContent: basis + stil }));
		this.knoten = document.createElement('div');
		this.rumpf.append(...this.childNodes);
		this.knoten.addEventListener('keydown', (e) => this.s.taste(e));
		this.append(this.knoten);
		this.overlay = new OverlayController({ ...withModalDialogConfig(), contentNode: this.knoten, hidesOnEsc: false, hidesOnOutsideClick: false });
		this.knoten.style.display = 'none';
	}

	private zeichne(modus?: string | null) {
		this.baue();
		const p = this.werte;
		const karte = p.variant === 'card';
		const knoten = this.knoten!;
		knoten.className = `dg${karte ? ' dg--card' : ''}`;
		knoten.style.width = p.width ?? '100%';
		const inhalt: Node[] = [this.rumpf];
		if (karte) {
			const kopf = Object.assign(document.createElement('div'), { className: 'dg-kopf' });
			const level = p.level ?? 0;
			const titel = Object.assign(document.createElement(level >= 1 && level <= 6 ? `h${level}` : 'strong'), { id: 'dg-titel', className: 'dg-titel', textContent: klartext(p.label) });
			const zu = Object.assign(document.createElement('button'), { type: 'button', className: 'vu-knopf' });
			zu.setAttribute('aria-label', SCHLIESSEN);
			zu.append(Object.assign(document.createElement('span'), { ariaHidden: 'true', textContent: '×' }));
			zu.addEventListener('click', () => this.s.close());
			tipp(
				zu,
				() => SCHLIESSEN,
				() => 'top',
			);
			kopf.append(titel, zu);
			inhalt.unshift(kopf);
		}
		knoten.replaceChildren(...inhalt);
		if (modus !== undefined) this.benenne(modus);
	}

	private benenne(modus: string | null) {
		const knoten = this.knoten!;
		const rahmen = knoten.closest('dialog')!;
		knoten.removeAttribute('role');
		rahmen.removeAttribute('role');
		const karte = this.werte.variant === 'card';
		rahmen.setAttribute(karte ? 'aria-labelledby' : 'aria-label', karte ? 'dg-titel' : klartext(this.werte.label));
		rahmen.removeAttribute(karte ? 'aria-label' : 'aria-labelledby');
		rahmen.setAttribute('aria-modal', String(modus === 'modal'));
	}

	private async zeige(modus: 'modal' | 'offen' | null) {
		this.baue();
		const overlay = this.overlay!;
		if (!modus) {
			await overlay.hide();
			this.knoten!.style.display = 'none';
			return;
		}
		const modal = modus === 'modal';
		overlay.updateConfig({ hasBackdrop: modal, preventsScroll: modal, trapsKeyboardFocus: modal });
		this.knoten!.style.display = '';
		this.zeichne();
		await overlay.show();
		this.benenne(modus);
		(this.knoten!.querySelector<HTMLElement>('button, [href], input') ?? this.knoten!.closest('dialog'))?.focus();
	}
}

customElements.define('fink-lion-dialog-voll', FinkLionDialogVoll);

import { html } from 'lit';
import { lionSeite } from '../../stichprobe/geruest-lion';
import { log } from '../../stichprobe/ereignis';
import type { FinkLionTextfeld } from '../input-text/lion';
import '../input-text/lion';
import { DETAILS, START, mitRueckrufen, type Props } from './pruefstand';

let props: Props = START;
lionSeite(
	'Textfeld',
	'',
	html`<form
		novalidate
		@submit=${(e: Event) => {
			e.preventDefault();
			log('submit', null);
		}}
	>
		<fink-lion-textfeld><label slot="label"></label></fink-lion-textfeld>
		<button type="submit" class="pruef-button">Weiter</button>
		<p id=${DETAILS.id}>${DETAILS.text}</p>
		<input type="hidden" id="spiegel" />
	</form>`,
);
const el = document.querySelector('fink-lion-textfeld') as FinkLionTextfeld;
window.setze = (p) => {
	props = { ...props, ...p };
	const { expert, neu: _neu, ...rest } = props;
	if (expert) el.querySelector('[slot="label"]')!.textContent = expert;
	el.p = mitRueckrufen(rest) as FinkLionTextfeld['p'];
};
window.feld = Object.assign(
	Object.fromEntries(['getValue', 'getValidity', 'focus', 'click', 'setSelectionStart', 'setSelectionRange', 'setRangeText'].map((n) => [n, (...a: unknown[]) => (el as any)[n](...a)])),
	{ selectionStart: () => el.selectionStart, selectionEnd: () => el.selectionEnd },
);
window.setze({});

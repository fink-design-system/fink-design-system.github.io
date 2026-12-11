/**
 * KoliBri pur als Web Components ohne Lazy-Loader: Custom-Elements-Build, je Komponente defineCustomElement.
 * register MUSS aus demselben Build kommen (dist/components/index.js); aus @public-ui/components importiert,
 * landet das Theme in einem zweiten Speicher und die Komponenten rendern ungestylt, ohne Fehlermeldung.
 */
import { register } from '@public-ui/components/dist/components/index.js';
import { defineCustomElement as b } from '@public-ui/components/dist/components/kol-button.js';
import { defineCustomElement as d } from '@public-ui/components/dist/components/kol-dialog.js';
import { defineCustomElement as i } from '@public-ui/components/dist/components/kol-input-text.js';
import { defineCustomElement as t } from '@public-ui/components/dist/components/kol-tabs.js';
import { defineCustomElement as s } from '@public-ui/components/dist/components/kol-table-stateful.js';
import { DEFAULT } from '@public-ui/theme-default';
import '@fink-ui/components/dist/fink/tokens.css';
import '../../src/shared/page.css';
import { FELD } from '../../src/stichprobe/input-text/vorgabe';
import { DIALOG } from '../../src/stichprobe/dialog/vorgabe';
import { REITER } from '../../src/stichprobe/tabs/vorgabe';
import { TABELLE, vergleiche } from '../../src/stichprobe/table-stateful/vorgabe';

const el = (tag: string, props: Record<string, unknown> = {}, kinder: (Node | string)[] = []) => {
	const e = document.createElement(tag) as HTMLElement & Record<string, unknown>;
	Object.assign(e, props);
	e.append(...kinder);
	return e;
};

const BAUSTEINE: Record<string, () => HTMLElement[]> = {
	'input-text': () => [el('kol-input-text', { _label: FELD.label, _hint: FELD.hint, _placeholder: FELD.placeholder, _required: true })],
	dialog: () => {
		const dialog = el('kol-dialog', { _label: DIALOG.titel }, [el('p', {}, [DIALOG.text])]);
		return [el('kol-button', { _label: DIALOG.oeffnen, _on: { onClick: () => (dialog as unknown as { openModal(): void }).openModal() } }), dialog];
	},
	tabs: () => [
		el(
			'kol-tabs',
			{ _label: REITER.label, _tabs: REITER.reiter.map((r) => ({ _label: r.label, _disabled: r.disabled })) },
			REITER.inhalte.map((t) => el('div', {}, [t])),
		),
	],
	'table-stateful': () => [
		el('kol-table-stateful', {
			_label: TABELLE.label,
			_data: TABELLE.zeilen,
			_headers: {
				horizontal: [
					TABELLE.spalten.map((s) => ({
						key: s.key,
						label: s.label,
						compareFn: vergleiche[s.key as keyof typeof vergleiche],
						sortDirection: 'NOS',
						textAlign: s.textAlign,
					})),
				],
			},
		}),
	],
};

export async function seite(titel: string, welche: string[]) {
	await register(DEFAULT, [], { translation: { name: 'de' } });
	[b, d, i, t, s].forEach((f) => f());
	const main = el('main', {}, [el('h1', {}, [titel])]);
	for (const w of welche) main.append(...BAUSTEINE[w]());
	document.getElementById('app')!.append(main);
}

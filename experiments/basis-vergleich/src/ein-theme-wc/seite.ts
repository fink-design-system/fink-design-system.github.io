/**
 * KoliBri pur, ein Theme, ohne Framework-Adapter: Web Components über den Lazy-Loader von Stencil — wie die
 * Lion-Seiten ohne React. Dieselben Fink-Tokens und derselbe Seitenrahmen. Prüfstand, zählt nicht zum Aufwand.
 */
import { register } from '@public-ui/components';
import { defineCustomElements } from '@public-ui/components/loader';
import { DEFAULT } from '@public-ui/theme-default';
import '@fink-ui/components/dist/fink/tokens.css';
import '../shared/page.css';
import { FELD } from '../stichprobe/input-text/vorgabe';
import { DIALOG } from '../stichprobe/dialog/vorgabe';
import { REITER } from '../stichprobe/tabs/vorgabe';
import { TABELLE, vergleiche } from '../stichprobe/table-stateful/vorgabe';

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
	tabs: () => [el('kol-tabs', { _label: REITER.label, _tabs: REITER.reiter.map((r) => ({ _label: r.label, _disabled: r.disabled })) }, REITER.inhalte.map((t) => el('div', {}, [t])))],
	'table-stateful': () => [
		el('kol-table-stateful', {
			_label: TABELLE.label,
			_data: TABELLE.zeilen,
			_headers: { horizontal: [TABELLE.spalten.map((s) => ({ key: s.key, label: s.label, compareFn: vergleiche[s.key as keyof typeof vergleiche], sortDirection: 'NOS', textAlign: s.textAlign }))] },
		}),
	],
};

export async function seite(titel: string, welche: string[]) {
	await register(DEFAULT, defineCustomElements, { translation: { name: 'de' } });
	const main = el('main', {}, [el('h1', {}, [titel])]);
	for (const w of welche) main.append(...BAUSTEINE[w]());
	document.getElementById('app')!.append(main);
}

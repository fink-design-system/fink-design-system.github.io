/** Dieselben vier Anwendungen wie demos/fink.tsx, direkt mit den KoliBri-Komponenten (React-Adapter von KoliBri). */
import { useRef, useState } from 'react';
import { KolButton, KolDialog, KolInputText, KolTableStateful, KolTabs } from '@public-ui/react-v19';
import type { HTMLKolDialogElement } from '@public-ui/react-v19';
import { FELD } from '../stichprobe/input-text/vorgabe';
import { DIALOG } from '../stichprobe/dialog/vorgabe';
import { REITER } from '../stichprobe/tabs/vorgabe';
import { TABELLE, vergleiche } from '../stichprobe/table-stateful/vorgabe';

export function PflichtfeldDemo() {
	const [wert, setWert] = useState('');
	const [beruehrt, setBeruehrt] = useState(false);
	const fehler = beruehrt && !wert.trim() ? FELD.pflicht : undefined;
	return (
		<KolInputText
			_label={FELD.label}
			_hint={FELD.hint}
			_placeholder={FELD.placeholder}
			_required
			_value={wert}
			_touched={beruehrt}
			_msg={fehler ? { _type: 'error', _description: fehler } : undefined}
			_on={{ onInput: (_e, value) => setWert(String(value ?? '')), onBlur: () => setBeruehrt(true) }}
		/>
	);
}

export function DialogDemo() {
	const ref = useRef<HTMLKolDialogElement>(null);
	return (
		<>
			<KolButton _label={DIALOG.oeffnen} _on={{ onClick: () => void ref.current?.openModal() }} />
			<KolDialog ref={ref} _label={DIALOG.titel}>
				<p>{DIALOG.text}</p>
				<KolButton _label={DIALOG.abbrechen} _on={{ onClick: () => void ref.current?.closeModal() }} />
				<KolButton _label={DIALOG.bestaetigen} _variant="danger" _on={{ onClick: () => void ref.current?.closeModal() }} />
			</KolDialog>
		</>
	);
}

export function TabsDemo() {
	return (
		<KolTabs _label={REITER.label} _tabs={REITER.reiter.map((reiter) => ({ _label: reiter.label, _disabled: reiter.disabled }))}>
			{REITER.inhalte.map((text, i) => (
				<div key={i}>{text}</div>
			))}
		</KolTabs>
	);
}

export function TabelleDemo() {
	return (
		<KolTableStateful
			_label={TABELLE.label}
			_data={TABELLE.zeilen}
			_headers={{ horizontal: [TABELLE.spalten.map((spalte) => ({ key: spalte.key, label: spalte.label, compareFn: vergleiche[spalte.key as keyof typeof vergleiche], sortDirection: 'NOS', textAlign: spalte.textAlign as 'left' | 'right' | undefined }))] }}
		/>
	);
}

/**
 * Anwendungen der fünf Stichproben-Komponenten auf Fink: dieselbe Verdrahtung wie auf den anderen Basen.
 * Prüfstand, zählt nicht zum Aufwand. Die Einzelseiten und die Seite „alle-fink“ nutzen sie.
 */
import { useRef, useState } from 'react';
import { FinkButton, FinkCalendar, FinkDialog, FinkInputText, FinkTableStateful, FinkTabs } from '@fink-ui/react';
import type { HTMLKolDialogElement } from '@public-ui/react-v19';
import { FELD } from '../input-text/vorgabe';
import { DIALOG } from '../dialog/vorgabe';
import { REITER } from '../tabs/vorgabe';
import { TABELLE, vergleiche } from '../table-stateful/vorgabe';
import { KALENDER } from '../calendar/vorgabe';
import { log } from '../ereignis';

export function PflichtfeldDemo() {
	const [wert, setWert] = useState('');
	const [beruehrt, setBeruehrt] = useState(false);
	const fehler = beruehrt && !wert.trim() ? FELD.pflicht : undefined;
	return (
		<FinkInputText
			_label={FELD.label}
			_hint={FELD.hint}
			_placeholder={FELD.placeholder}
			_required
			_value={wert}
			_touched={beruehrt}
			_msg={fehler ? { _type: 'error', _description: fehler } : undefined}
			_on={{ onInput: (_e, value) => { setWert(String(value ?? '')); log('wert', String(value ?? '')); }, onBlur: () => setBeruehrt(true) }}
		/>
	);
}

export function DialogDemo() {
	const ref = useRef<HTMLKolDialogElement>(null);
	const [offen, setOffen] = useState(false);
	const schliessen = () => {
		setOffen(false);
		log('dialog', 'geschlossen');
	};
	return (
		<>
			<FinkButton
				_label={DIALOG.oeffnen}
				_on={{
					onClick: () => {
						setOffen(true);
						void ref.current?.openModal();
					},
				}}
			/>
			<FinkDialog ref={ref} _label={DIALOG.titel} _on={{ onClose: () => schliessen() }}>
				<p>{DIALOG.text}</p>
				<FinkButton _label={DIALOG.abbrechen} _on={{ onClick: () => void ref.current?.closeModal() }} />
				<FinkButton
					_label={DIALOG.bestaetigen}
					_variant="danger"
					_on={{
						onClick: () => {
							log('dialog', 'zurückgezogen');
							void ref.current?.closeModal();
						},
					}}
				/>
			</FinkDialog>
		</>
	);
}

export function TabsDemo() {
	return (
		<FinkTabs _label={REITER.label} _tabs={REITER.reiter.map((reiter) => ({ _label: reiter.label, _disabled: reiter.disabled }))} _on={{ onSelect: (_e, index) => log('tab', index) }}>
			{REITER.inhalte.map((text, i) => (
				<div key={i}>{text}</div>
			))}
		</FinkTabs>
	);
}

export function TabelleDemo() {
	return (
		<FinkTableStateful
			_label={TABELLE.label}
			_data={TABELLE.zeilen}
			_headers={{ horizontal: [TABELLE.spalten.map((spalte) => ({ key: spalte.key, label: spalte.label, compareFn: vergleiche[spalte.key], sortDirection: 'NOS', textAlign: spalte.textAlign }))] }}
			_on={{ onSortChange: (_e, payload) => log('sort', payload) }}
		/>
	);
}

export function KalenderDemo() {
	return (
		<FinkCalendar
			_label={KALENDER.label}
			_value={KALENDER.value}
			_min={KALENDER.min}
			_max={KALENDER.max}
			_disableWeekends
			_markers={KALENDER.markers}
			_markerLabel={KALENDER.markerLabel}
			onFinkChange={(event) => log('datum', event.detail)}
		/>
	);
}

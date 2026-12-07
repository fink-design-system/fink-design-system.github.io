/**
 * Anwendungen der fünf Stichproben-Komponenten auf React Aria. Prüfstand, zählt nicht zum Aufwand; die
 * Nachbauten liegen in src/stichprobe/<Komponente>/react-aria.tsx.
 */
import { useState } from 'react';
import { Pflichtfeld } from '../input-text/react-aria';
import '../input-text/react-aria.css';
import { ModalerDialog } from '../dialog/react-aria';
import '../dialog/react-aria.css';
import { TabsBaustein } from '../tabs/react-aria';
import '../tabs/react-aria.css';
import { SortierbareTabelle } from '../table-stateful/react-aria';
import '../table-stateful/react-aria.css';
import { Monatskalender } from '../calendar/react-aria';
import '../calendar/react-aria.css';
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
		<Pflichtfeld
			label={FELD.label}
			hint={FELD.hint}
			placeholder={FELD.placeholder}
			required
			value={wert}
			msg={fehler ? { type: 'error', description: fehler } : undefined}
			onInput={(w) => {
				setWert(w);
				log('wert', w);
			}}
			onBlur={() => setBeruehrt(true)}
		/>
	);
}

export function DialogDemo() {
	const [offen, setOffen] = useState(false);
	const schliessen = () => {
		setOffen(false);
		log('dialog', 'geschlossen');
	};
	return (
		<>
			<button type="button" className="pruef-button" onClick={() => setOffen(true)}>
				{DIALOG.oeffnen}
			</button>
			<ModalerDialog label={DIALOG.titel} open={offen} onClose={schliessen}>
				<p>{DIALOG.text}</p>
				<div className="pruef-aktionen">
					<button type="button" className="pruef-button" onClick={schliessen}>
						{DIALOG.abbrechen}
					</button>
					<button
						type="button"
						className="pruef-button pruef-button--gefahr"
						onClick={() => {
							log('dialog', 'zurückgezogen');
							schliessen();
						}}
					>
						{DIALOG.bestaetigen}
					</button>
				</div>
			</ModalerDialog>
		</>
	);
}

export function TabsDemo() {
	return (
		<TabsBaustein label={REITER.label} tabs={REITER.reiter} onSelect={(index) => log('tab', index)}>
			{REITER.inhalte.map((text) => (
				<div key={text}>{text}</div>
			))}
		</TabsBaustein>
	);
}

export function TabelleDemo() {
	return (
		<SortierbareTabelle
			label={TABELLE.label}
			spalten={TABELLE.spalten.map((spalte) => ({ ...spalte, vergleiche: vergleiche[spalte.key] }))}
			zeilen={TABELLE.zeilen}
			onSortChange={(sortierung) => log('sort', sortierung)}
		/>
	);
}

export function KalenderDemo() {
	return (
		<Monatskalender
			label={KALENDER.label}
			value={KALENDER.value}
			min={KALENDER.min}
			max={KALENDER.max}
			disableWeekends
			markers={KALENDER.markers}
			markerLabel={KALENDER.markerLabel}
			onChange={(iso) => log('datum', iso)}
		/>
	);
}

/** Anwendung von Dialog auf react-aria. Prüfstand, zählt nicht zum Aufwand. */
import { useState } from 'react';
import { ModalerDialog } from '../../dialog/react-aria';
import '../../dialog/react-aria.css';
import { DIALOG } from '../../dialog/vorgabe';
import { log } from '../../ereignis';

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

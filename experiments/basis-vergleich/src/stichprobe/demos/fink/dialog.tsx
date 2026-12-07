/** Anwendung von Dialog auf fink. Prüfstand, zählt nicht zum Aufwand. */
import { useRef, useState } from 'react';
import { FinkButton, FinkDialog } from '@fink-ui/react';
import type { HTMLKolDialogElement } from '@public-ui/react-v19';
import { DIALOG } from '../../dialog/vorgabe';
import { log } from '../../ereignis';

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

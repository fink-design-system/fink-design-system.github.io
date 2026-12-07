/** Anwendung von Dialog auf KoliBri pur mit React-Adapter. Prüfstand. */
import { useRef } from 'react';
import { KolButton, KolDialog } from '@public-ui/react-v19';
import type { HTMLKolDialogElement } from '@public-ui/react-v19';
import { DIALOG } from '../../stichprobe/dialog/vorgabe';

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

import type { ReactNode } from 'react';
import { Dialog } from '@base-ui/react';

export interface ModalerDialogProps {
	label: string;
	open: boolean;
	onClose: () => void;
	children: ReactNode;
}

/**
 * Modaler Dialog auf Base UI: Dialog ohne eigenen Auslöser (der gehört der Anwendung). Base UI meldet den
 * Grund des Schließens; ein Klick daneben schließt nicht, weil die Anwendung nur die anderen Gründe annimmt.
 */
export function ModalerDialog({ label, open, onClose, children }: ModalerDialogProps) {
	return (
		<Dialog.Root open={open} onOpenChange={(istOffen, details) => !istOffen && details.reason !== 'outside-press' && onClose()}>
			<Dialog.Portal>
				<Dialog.Backdrop className="sp-modal" />
				<Dialog.Viewport className="sp-viewport">
					<Dialog.Popup className="sp-dialog" aria-label={label}>
						{children}
					</Dialog.Popup>
				</Dialog.Viewport>
			</Dialog.Portal>
		</Dialog.Root>
	);
}

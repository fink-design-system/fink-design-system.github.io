import type { ReactNode } from 'react';
import { Dialog as ReactAriaDialog, DialogTrigger, Modal } from 'react-aria-components';

export interface ModalerDialogProps {
	label: string;
	open: boolean;
	onClose: () => void;
	children: ReactNode;
}

/**
 * Modaler Dialog auf React Aria: DialogTrigger ohne Auslöser (der gehört der Anwendung), Modal ohne
 * Schließen per Klick daneben. Escape schließt, der Fokus kehrt zum zuvor fokussierten Element zurück.
 */
export function ModalerDialog({ label, open, onClose, children }: ModalerDialogProps) {
	return (
		<DialogTrigger isOpen={open} onOpenChange={(istOffen) => !istOffen && onClose()}>
			<Modal className="sp-modal">
				<ReactAriaDialog className="sp-dialog" aria-label={label} aria-modal="true">
					{children}
				</ReactAriaDialog>
			</Modal>
		</DialogTrigger>
	);
}

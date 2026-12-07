import type { ReactNode } from 'react';
import { Dialog } from '@ark-ui/react';

export interface ModalerDialogProps {
	label: string;
	open: boolean;
	onClose: () => void;
	children: ReactNode;
}

/** Modaler Dialog auf Ark UI: Dialog ohne Auslöser (der gehört der Anwendung); Escape schließt, ein Klick daneben nicht. */
export function ModalerDialog({ label, open, onClose, children }: ModalerDialogProps) {
	return (
		<Dialog.Root open={open} onOpenChange={(details) => !details.open && onClose()} closeOnInteractOutside={false}>
			<Dialog.Backdrop className="sp-modal" />
			<Dialog.Positioner className="sp-positioner">
				<Dialog.Content className="sp-dialog" aria-label={label}>
					{children}
				</Dialog.Content>
			</Dialog.Positioner>
		</Dialog.Root>
	);
}

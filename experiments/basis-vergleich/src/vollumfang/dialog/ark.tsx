/** Dialog auf Ark UI. */
import { Dialog, Portal } from '@ark-ui/react';
import { Hinweisblase } from '../basis/tipp-ark';
import { Inhalt, useDialog, type DialogProps } from './react';

export function Baustein(p: DialogProps) {
	const d = useDialog(p);
	const modal = d.modus !== 'offen';
	return (
		<Dialog.Root open={d.modus !== null} modal={modal} trapFocus={modal} preventScroll={modal} closeOnEscape={false} closeOnInteractOutside={false} unmountOnExit lazyMount>
			<Portal>
				{modal && <Dialog.Backdrop className="dg-hintergrund" />}
				<Dialog.Positioner className={modal ? 'dg-lage' : 'dg-lage dg-lage--offen'}>
					<Dialog.Content {...d.attribute}>
						<Inhalt p={p} karte={d.karte} close={d.close} Tipp={Hinweisblase} Titel={Dialog.Title} />
					</Dialog.Content>
				</Dialog.Positioner>
			</Portal>
		</Dialog.Root>
	);
}

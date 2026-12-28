/** Dialog auf Base UI. */
import { Dialog } from '@base-ui/react';
import { Hinweisblase } from '../basis/tipp-base-ui';
import { Inhalt, useDialog, type DialogProps } from './react';

const Titel = ({ children }: { children: any }) => <Dialog.Title render={children} />;

export function Baustein(p: DialogProps) {
	const d = useDialog(p);
	return (
		<Dialog.Root open={d.modus !== null} modal={d.modus !== 'offen'} disablePointerDismissal onOpenChange={(_o, details) => details.cancel()}>
			<Dialog.Portal>
				{d.modus === 'modal' && <Dialog.Backdrop className="dg-hintergrund" />}
				<Dialog.Popup {...d.attribute} className={`${d.attribute.className} dg-mitte`}>
					<Inhalt p={p} karte={d.karte} close={d.close} Tipp={Hinweisblase} Titel={Titel} />
				</Dialog.Popup>
			</Dialog.Portal>
		</Dialog.Root>
	);
}

/** Dialog auf React Aria: modal über ModalOverlay/Modal/Dialog, nicht modal als Dialog ohne Überlagerung. */
import { useId, type Ref } from 'react';
import { Dialog, Modal, ModalOverlay } from 'react-aria-components';
import { Hinweisblase } from '../basis/tipp-react-aria';
import { Inhalt, useDialog, type DialogProps } from './react';

export function Baustein(p: DialogProps) {
	const d = useDialog(p);
	const id = useId();
	const { onKeyDown, className, style, ...aria } = d.attribute;
	// React Aria reicht aria-modal nicht an das Element durch.
	const merke: Ref<HTMLElement> = (el) => el?.setAttribute('aria-modal', String(d.modus === 'modal'));
	const inhalt = (
		<Dialog ref={merke} className="dg-inneres" {...aria} aria-labelledby={d.karte ? id : undefined}>
			<Inhalt p={p} karte={d.karte} titelId={id} close={d.close} Tipp={Hinweisblase} />
		</Dialog>
	);
	if (d.modus === 'offen')
		return (
			<div className={`${className} dg--offen`} style={style}>
				{inhalt}
			</div>
		);
	return (
		<ModalOverlay className="dg-hintergrund" isOpen={d.modus === 'modal'} isKeyboardDismissDisabled>
			<Modal className={className} style={style}>
				<div onKeyDown={onKeyDown}>{inhalt}</div>
			</Modal>
		</ModalOverlay>
	);
}

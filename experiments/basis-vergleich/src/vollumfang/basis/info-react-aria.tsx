import { Button, Dialog, DialogTrigger, Popover } from 'react-aria-components';
import type { Eigenschaften } from '../input-text/logik';

/** Info-Popover an der Beschriftung. */
export function Info({ p }: { p: { infoPopover: NonNullable<Eigenschaften['infoPopover']> } }) {
	return (
		<DialogTrigger>
			<Button className="tf-knopf" aria-label={p.infoPopover._label}>
				<i className={`tf-symbol ${p.infoPopover._icons ?? ''}`} aria-hidden="true">
					ⓘ
				</i>
			</Button>
			<Popover className="tf-popover" placement="right">
				<Dialog aria-label={p.infoPopover._label}>{p.infoPopover._content}</Dialog>
			</Popover>
		</DialogTrigger>
		
	);
}

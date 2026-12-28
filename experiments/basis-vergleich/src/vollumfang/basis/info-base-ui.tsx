import { Popover } from '@base-ui/react';
import type { Eigenschaften } from '../input-text/logik';

/** Info-Popover an der Beschriftung. */
export function Info({ p }: { p: { infoPopover: NonNullable<Eigenschaften['infoPopover']> } }) {
	return (
		<Popover.Root>
			<Popover.Trigger className="tf-knopf" aria-label={p.infoPopover._label}>
				<i className={`tf-symbol ${p.infoPopover._icons ?? ''}`} aria-hidden="true">
					ⓘ
				</i>
			</Popover.Trigger>
			<Popover.Portal>
				<Popover.Positioner side="right" sideOffset={8}>
					<Popover.Popup className="tf-popover" aria-label={p.infoPopover._label}>
						{p.infoPopover._content}
					</Popover.Popup>
				</Popover.Positioner>
			</Popover.Portal>
		</Popover.Root>
		
	);
}

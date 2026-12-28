import { Popover, Portal } from '@ark-ui/react';
import type { Eigenschaften } from '../input-text/logik';

/** Info-Popover an der Beschriftung. */
export function Info({ p }: { p: { infoPopover: NonNullable<Eigenschaften['infoPopover']> } }) {
	return (
		<Popover.Root positioning={{ placement: 'right' }}>
			<Popover.Trigger className="tf-knopf" aria-label={p.infoPopover._label}>
				<i className={`tf-symbol ${p.infoPopover._icons ?? ''}`} aria-hidden="true">
					ⓘ
				</i>
			</Popover.Trigger>
			<Portal>
				<Popover.Positioner>
					<Popover.Content className="tf-popover" aria-label={p.infoPopover._label}>
						{p.infoPopover._content}
					</Popover.Content>
				</Popover.Positioner>
			</Portal>
		</Popover.Root>
		
	);
}

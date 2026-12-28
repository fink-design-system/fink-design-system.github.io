/** Tooltip der Basis. */
import { Portal, Tooltip } from '@ark-ui/react';
import type { Tipp } from '../input-text/teile';

export const Hinweisblase: Tipp = ({ text, align, children }) => (
	<Tooltip.Root openDelay={300} closeOnPointerDown={false} positioning={{ placement: align }}>
		<Tooltip.Trigger asChild>
			<span className="tf-anker">{children}</span>
		</Tooltip.Trigger>
		<Portal>
			<Tooltip.Positioner>
				<Tooltip.Content className="tf-tipp">{text}</Tooltip.Content>
			</Tooltip.Positioner>
		</Portal>
	</Tooltip.Root>
);

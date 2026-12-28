/** Tooltip der Basis. */
import { Tooltip } from '@base-ui/react';
import type { Tipp } from '../input-text/teile';

export const Hinweisblase: Tipp = ({ text, align, children }) => (
	<Tooltip.Root>
		<Tooltip.Trigger delay={300} closeOnClick={false} render={<span className="tf-anker">{children}</span>} />
		<Tooltip.Portal>
			<Tooltip.Positioner side={align} sideOffset={8}>
				<Tooltip.Popup className="tf-tipp">{text}</Tooltip.Popup>
			</Tooltip.Positioner>
		</Tooltip.Portal>
	</Tooltip.Root>
);

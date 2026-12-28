/** Tooltip der Basis. */
import { Focusable, Tooltip, TooltipTrigger } from 'react-aria-components';
import type { Tipp } from '../input-text/teile';

export const Hinweisblase: Tipp = ({ text, align, children }) => (
	<TooltipTrigger delay={300}>
		<Focusable>{children as any}</Focusable>
		<Tooltip className="tf-tipp" placement={align} offset={8}>
			{text}
		</Tooltip>
	</TooltipTrigger>
);

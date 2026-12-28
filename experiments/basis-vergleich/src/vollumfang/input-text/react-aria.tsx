/** Textfeld auf React Aria: TextField, Label, Input, TooltipTrigger und DialogTrigger mit Popover. */
import { Input, Label, TextField } from 'react-aria-components';
import { Fuss, LabelInhalt, Zeile, useTextfeld, type TextfeldProps } from './teile';
import { Hinweisblase } from '../basis/tipp-react-aria';
import { Info } from '../basis/info-react-aria';
import './stil.css';

export function Textfeld(p: TextfeldProps) {
	const z = useTextfeld(p);
	return (
		<div ref={z.wurzel} className={z.klassen}>
			<TextField value={z.wert} isDisabled={p.disabled} isReadOnly={p.readOnly} isRequired={p.required} isInvalid={z.attribute['aria-invalid'] === 'true'}>
				<div className="tf-kopf">
					<Label className="tf-label" htmlFor={z.id}>
						<LabelInhalt p={p} />
					</Label>
					{p.infoPopover && !z.expert && <Info p={{ infoPopover: p.infoPopover }} />}
				</div>
				<Zeile p={p} z={z} Tipp={Hinweisblase}>
					<Input {...z.attribute} />
				</Zeile>
				<Fuss p={p} z={z} />
			</TextField>
		</div>
	);
}

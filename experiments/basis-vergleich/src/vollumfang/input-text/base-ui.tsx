/** Textfeld auf Base UI: Field, Tooltip und Popover. */
import { Field } from '@base-ui/react';
import { Fuss, LabelInhalt, Zeile, useTextfeld, type TextfeldProps } from './teile';
import { Hinweisblase } from '../basis/tipp-base-ui';
import { Info } from '../basis/info-base-ui';
import './stil.css';

export function Textfeld(p: TextfeldProps) {
	const z = useTextfeld(p);
	const { value, onChange, ...attribute } = z.attribute;
	return (
		<div ref={z.wurzel} className={z.klassen}>
			<Field.Root disabled={p.disabled} invalid={attribute['aria-invalid'] === 'true'}>
				<div className="tf-kopf">
					<Field.Label className="tf-label">
						<LabelInhalt p={p} />
					</Field.Label>
					{p.infoPopover && !z.expert && <Info p={{ infoPopover: p.infoPopover }} />}
				</div>
				<Zeile p={p} z={z} Tipp={Hinweisblase}>
					<Field.Control {...(attribute as object)} value={value} onChange={onChange} />
				</Zeile>
				<Fuss p={p} z={z} />
			</Field.Root>
		</div>
	);
}

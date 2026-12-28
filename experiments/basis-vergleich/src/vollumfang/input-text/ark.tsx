/** Textfeld auf Ark UI: Field, Tooltip und Popover. */
import { Field } from '@ark-ui/react';
import { Fuss, LabelInhalt, Zeile, useTextfeld, type TextfeldProps } from './teile';
import { Hinweisblase } from '../basis/tipp-ark';
import { Info } from '../basis/info-ark';
import './stil.css';

export function Textfeld(p: TextfeldProps) {
	const z = useTextfeld(p);
	return (
		<div ref={z.wurzel} className={z.klassen}>
			<Field.Root ids={{ control: z.id }} disabled={p.disabled} readOnly={p.readOnly} required={p.required} invalid={z.attribute['aria-invalid'] === 'true'}>
				<div className="tf-kopf">
					<Field.Label className="tf-label">
						<LabelInhalt p={p} />
					</Field.Label>
					{p.infoPopover && !z.expert && <Info p={{ infoPopover: p.infoPopover }} />}
				</div>
				<Zeile p={p} z={z} Tipp={Hinweisblase}>
					<Field.Input {...z.attribute} />
				</Zeile>
				<Fuss p={p} z={z} />
			</Field.Root>
		</div>
	);
}

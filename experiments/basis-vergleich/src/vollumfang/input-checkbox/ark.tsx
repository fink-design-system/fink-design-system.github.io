/** Kontrollkästchen auf Ark UI: Checkbox mit verstecktem nativen Kästchen. */
import { Checkbox } from '@ark-ui/react';
import { Hinweisblase } from '../basis/tipp-ark';
import { Info } from '../basis/info-ark';
import { Beschriftung, Rahmen, Zeichen, useKaestchen, type KaestchenProps } from './react';

export function Baustein(p: KaestchenProps) {
	const z = useKaestchen(p);
	return (
		<Rahmen p={p} z={z} Tipp={Hinweisblase} Info={Info}>
			<Checkbox.Root
				className="cb-label"
				checked={z.halb ? 'indeterminate' : z.an}
				disabled={p.disabled}
				onCheckedChange={(d) => z.schalte(d.checked === true)}
			>
				<Checkbox.Control className="cb-kasten">
					<Zeichen p={p} z={z} />
				</Checkbox.Control>
				<Checkbox.Label className={p.hideLabel ? 'tf-nurlesen' : 'cb-text'}>
					<Beschriftung p={p} />
				</Checkbox.Label>
				<Checkbox.HiddenInput />
			</Checkbox.Root>
		</Rahmen>
	);
}

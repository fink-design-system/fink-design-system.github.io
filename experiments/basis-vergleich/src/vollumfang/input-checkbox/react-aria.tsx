/** Kontrollkästchen auf React Aria: Checkbox. */
import { Checkbox } from 'react-aria-components';
import { Hinweisblase } from '../basis/tipp-react-aria';
import { Info } from '../basis/info-react-aria';
import { Beschriftung, Rahmen, Zeichen, useKaestchen, type KaestchenProps } from './react';

export function Baustein(p: KaestchenProps) {
	const z = useKaestchen(p);
	return (
		<Rahmen p={p} z={z} Tipp={Hinweisblase} Info={Info}>
			<Checkbox className="cb-label" isSelected={z.an} isIndeterminate={z.halb} isDisabled={p.disabled} onChange={z.schalte}>
				<Zeichen p={p} z={z} />
				<span className={p.hideLabel ? 'tf-nurlesen' : 'cb-text'}>
					<Beschriftung p={p} />
				</span>
			</Checkbox>
		</Rahmen>
	);
}

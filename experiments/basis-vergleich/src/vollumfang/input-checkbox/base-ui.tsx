/**
 * Kontrollkästchen auf Base UI: Base UI bedient über ein span mit Rolle checkbox und hält das native Feld
 * verborgen; die Vorgabe verlangt Fokus, Attribute und Ereignisse am nativen Feld, darum bleibt es hier nativ.
 */
import { Field } from '@base-ui/react';
import { Hinweisblase } from '../basis/tipp-base-ui';
import { Info } from '../basis/info-base-ui';
import { Beschriftung, Rahmen, Zeichen, useKaestchen, type KaestchenProps } from './react';

export function Baustein(p: KaestchenProps) {
	const z = useKaestchen(p);
	return (
		<Rahmen p={p} z={z} Tipp={Hinweisblase} Info={Info}>
			<Field.Root disabled={p.disabled}>
				<Field.Label className="cb-label">
					<Field.Control
						type="checkbox"
						className="cb-nativ"
						{...(p.hideLabel ? { 'aria-labelledby': undefined } : {})}
						checked={z.an}
						onChange={(e) => z.schalte((e.target as HTMLInputElement).checked)}
					/>
					<Zeichen p={p} z={z} />
					<span className={p.hideLabel ? 'tf-nurlesen' : 'cb-text'}>
						<Beschriftung p={p} />
					</span>
				</Field.Label>
			</Field.Root>
		</Rahmen>
	);
}

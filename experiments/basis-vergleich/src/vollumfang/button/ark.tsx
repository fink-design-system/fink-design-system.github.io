/** Knopf auf Ark UI: Ark hat keinen Knopf-Baustein, nur die Fabrik ark.button. */
import { ark } from '@ark-ui/react';
import { Hinweisblase } from '../basis/tipp-ark';
import { Rahmen, useKnopf, type KnopfProps } from './react';

export function Baustein(p: KnopfProps) {
	const k = useKnopf(p);
	return (
		<Rahmen p={p} id={k.id} Tipp={Hinweisblase}>
			{(inhalt) => (
				<ark.button ref={k.el} className="bt-knopf" onClick={k.klick} type={p.type ?? 'button'} disabled={p.disabled}>
					{inhalt}
				</ark.button>
			)}
		</Rahmen>
	);
}

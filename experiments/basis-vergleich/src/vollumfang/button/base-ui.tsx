/** Knopf auf Base UI: Button. */
import { Button } from '@base-ui/react';
import { Hinweisblase } from '../basis/tipp-base-ui';
import { Rahmen, useKnopf, type KnopfProps } from './react';

export function Baustein(p: KnopfProps) {
	const k = useKnopf(p);
	return (
		<Rahmen p={p} id={k.id} Tipp={Hinweisblase}>
			{(inhalt) => (
				<Button ref={k.el} className="bt-knopf" onClick={k.klick} type={p.type ?? 'button'} disabled={p.disabled}>
					{inhalt}
				</Button>
			)}
		</Rahmen>
	);
}

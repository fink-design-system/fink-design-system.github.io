/** Knopf auf React Aria: Button. */
import { Button } from 'react-aria-components';
import { Hinweisblase } from '../basis/tipp-react-aria';
import { Rahmen, useKnopf, type KnopfProps } from './react';

export function Baustein(p: KnopfProps) {
	const k = useKnopf(p);
	return (
		<Rahmen p={p} id={k.id} Tipp={Hinweisblase}>
			{(inhalt) => (
				<Button ref={k.el} className="bt-knopf" onClick={k.klick} type={p.type ?? 'button'} isDisabled={p.disabled}>
					{inhalt}
				</Button>
			)}
		</Rahmen>
	);
}

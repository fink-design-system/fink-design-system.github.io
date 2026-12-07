/** Anwendung von Pflichtfeld auf react-aria. Prüfstand, zählt nicht zum Aufwand. */
import { useState } from 'react';
import { Pflichtfeld } from '../../input-text/react-aria';
import '../../input-text/react-aria.css';
import { FELD } from '../../input-text/vorgabe';
import { log } from '../../ereignis';

export function PflichtfeldDemo() {
	const [wert, setWert] = useState('');
	const [beruehrt, setBeruehrt] = useState(false);
	const fehler = beruehrt && !wert.trim() ? FELD.pflicht : undefined;
	return (
		<Pflichtfeld
			label={FELD.label}
			hint={FELD.hint}
			placeholder={FELD.placeholder}
			required
			value={wert}
			msg={fehler ? { type: 'error', description: fehler } : undefined}
			onInput={(w) => {
				setWert(w);
				log('wert', w);
			}}
			onBlur={() => setBeruehrt(true)}
		/>
	);
}

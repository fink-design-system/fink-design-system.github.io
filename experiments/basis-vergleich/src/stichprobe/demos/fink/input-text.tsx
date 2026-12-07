/** Anwendung von Pflichtfeld auf fink. Prüfstand, zählt nicht zum Aufwand. */
import { useState } from 'react';
import { FinkInputText } from '@fink-ui/react';
import { FELD } from '../../input-text/vorgabe';
import { log } from '../../ereignis';

export function PflichtfeldDemo() {
	const [wert, setWert] = useState('');
	const [beruehrt, setBeruehrt] = useState(false);
	const fehler = beruehrt && !wert.trim() ? FELD.pflicht : undefined;
	return (
		<FinkInputText
			_label={FELD.label}
			_hint={FELD.hint}
			_placeholder={FELD.placeholder}
			_required
			_value={wert}
			_touched={beruehrt}
			_msg={fehler ? { _type: 'error', _description: fehler } : undefined}
			_on={{ onInput: (_e, value) => { setWert(String(value ?? '')); log('wert', String(value ?? '')); }, onBlur: () => setBeruehrt(true) }}
		/>
	);
}

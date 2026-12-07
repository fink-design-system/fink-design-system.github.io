/** Anwendung von Pflichtfeld auf KoliBri pur mit React-Adapter. Prüfstand. */
import { useState } from 'react';
import { KolInputText } from '@public-ui/react-v19';
import { FELD } from '../../stichprobe/input-text/vorgabe';

export function PflichtfeldDemo() {
	const [wert, setWert] = useState('');
	const [beruehrt, setBeruehrt] = useState(false);
	const fehler = beruehrt && !wert.trim() ? FELD.pflicht : undefined;
	return (
		<KolInputText
			_label={FELD.label}
			_hint={FELD.hint}
			_placeholder={FELD.placeholder}
			_required
			_value={wert}
			_touched={beruehrt}
			_msg={fehler ? { _type: 'error', _description: fehler } : undefined}
			_on={{ onInput: (_e, value) => setWert(String(value ?? '')), onBlur: () => setBeruehrt(true) }}
		/>
	);
}

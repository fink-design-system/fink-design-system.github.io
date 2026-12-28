/** Meldung für die React-Basen: keine der drei Bibliotheken hat dafür einen Baustein. */
import { useEffect, useId, useState, type ReactNode } from 'react';
import { ARTEN, SCHLIESSEN, alarm, type Eigenschaften } from './logik';
import { Knopf } from '../basis/knopf';
import { Text, Ueberschrift } from '../basis/text';
import type { Tipp } from '../input-text/teile';
import '../basis/basis.css';
import './stil.css';

export function Meldung({ Tipp, children, ...p }: Eigenschaften & { Tipp: Tipp; children?: ReactNode }) {
	const id = useId();
	const [alarmiert, setAlarmiert] = useState(!!p.alert);
	useEffect(() => {
		setAlarmiert(!!p.alert);
		return p.alert ? alarm(() => setAlarmiert(false)) : undefined;
	}, [p.alert]);
	const art = p.type ?? 'default';
	return (
		<div className={`al al--${art} al--${p.variant ?? 'msg'}`} role={alarmiert ? 'alert' : undefined}>
			<span className="vu-nurlesen">{ARTEN[art][0]}</span>
			<span className="al-zeichen" aria-hidden="true">
				{ARTEN[art][1]}
			</span>
			<div className="al-mitte">
				{p.label?.length ? (
					<Ueberschrift level={p.level} id={id} className="al-titel">
						<Text label={p.label} />
					</Ueberschrift>
				) : null}
				<div aria-describedby={p.label?.length ? id : undefined}>{children}</div>
			</div>
			{p.hasCloser && <Knopf Tipp={Tipp} text={SCHLIESSEN} zeichen="✕" onClick={() => p.on?.onClose?.(new Event('Close'))} />}
		</div>
	);
}

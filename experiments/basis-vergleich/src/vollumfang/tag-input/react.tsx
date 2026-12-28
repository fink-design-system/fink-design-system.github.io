/** Von den React-Basen geteilt: Zustand, Aufbau und (für Basen ohne passenden Baustein) die Tag-Liste. */
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { TEXTE, anfang, feldWerte, tagSteuerung, type Eigenschaften } from './logik';
import '../basis/basis.css';
import './stil.css';

export interface ListeProps {
	p: Eigenschaften;
	werte: string[];
	entferne: (v: string) => void;
}

export const Liste = ({ p, werte, entferne }: ListeProps) => (
	<ul className="ti-liste" aria-label={TEXTE.ausgewaehlt(p.label)}>
		{werte.map((v) => (
			<li key={v} className="ti-tag">
				{v}
				<button type="button" className="vu-knopf" aria-label={TEXTE.entfernen(v)} disabled={p.disabled} onClick={() => entferne(v)}>
					<span aria-hidden="true">✕</span>
				</button>
			</li>
		))}
	</ul>
);

export function TagEingabe({ Textfeld, Tags = Liste, ...p }: Eigenschaften & { Textfeld: ComponentType<any>; Tags?: ComponentType<ListeProps>; children?: ReactNode }) {
	const [stand, setStand] = useState(() => anfang(p.value));
	const aktuell = useRef({ p, stand });
	aktuell.current = { p, stand };
	const [t] = useState(() =>
		tagSteuerung(
			() => aktuell.current.p,
			() => aktuell.current.stand,
			(s) => {
				aktuell.current.stand = s;
				flushSync(() => setStand(s));
			},
		),
	);
	const vorgabe = p.value?.join('\u0000');
	useEffect(() => setStand((s) => (p.value ? { ...s, werte: p.value } : s)), [vorgabe]);
	return (
		<div className="ti">
			<Textfeld {...feldWerte(p, stand, t)} />
			{stand.werte.length > 0 && <Tags p={p} werte={stand.werte} entferne={t.entferne} />}
			<span className="vu-nurlesen" role="status">
				{stand.status}
			</span>
		</div>
	);
}

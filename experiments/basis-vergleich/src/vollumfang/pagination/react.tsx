/** Teile der Seitenblätterung für die React-Basen; die Liste liefert die Basis oder der Standard unten. */
import { useEffect, useState, type ReactNode } from 'react';
import { KNOEPFE, TEXTE, eintraege, sichtbar, stand, zahl, ziel, type Eigenschaften, type Richtung } from './logik';
import { Knopf } from '../basis/knopf';
import type { Tipp } from '../input-text/teile';
import '../basis/basis.css';
import './stil.css';

export function useBlaettern(p: Eigenschaften) {
	const [gewaehlt, setGewaehlt] = useState<number>();
	useEffect(() => setGewaehlt(undefined), [p.pageSize]);
	const s = stand(p, gewaehlt);
	// Eine Seite außerhalb der Grenzen wird gemeldet, damit die Anwendung nachziehen kann.
	useEffect(() => {
		if (s.seite !== p.page) p.on?.onChangePage?.(new Event('change'), s.seite);
	}, [s.seite, p.page]);
	const gehe = (ev: Event, seite: number) => {
		p.on?.onClick?.(ev, seite);
		p.on?.onChangePage?.(ev, seite);
	};
	const waehle = (ev: Event, wert: number) => {
		setGewaehlt(wert);
		p.on?.onChangePageSize?.(ev, wert);
	};
	return { ...s, gehe, waehle };
}
type Stand = ReturnType<typeof useBlaettern>;

export function Rahmen({ p, s, children }: { p: Eigenschaften; s: Stand; children: ReactNode }) {
	return (
		<div className="pg">
			<span role="status" aria-live="polite">
				{s.bereich}
			</span>
			<nav aria-label={p.label || TEXTE.label}>{children}</nav>
			{s.optionen.length > 0 && (
				<label className="pg-groesse">
					{TEXTE.jeSeite}
					<select value={s.groesse} onChange={(e) => s.waehle(e.nativeEvent, Number(e.target.value))}>
						{s.optionen.map((n) => (
							<option key={n} value={n}>
								{n}
							</option>
						))}
					</select>
				</label>
			)}
		</div>
	);
}

export function Seitenblaettern({ Tipp, ...p }: Eigenschaften & { Tipp: Tipp }) {
	const s = useBlaettern(p);
	const richtung = (r: Richtung) =>
		sichtbar(p, r) && (
			<li key={r}>
				<Tipp text={KNOEPFE[r][0]} align={p.tooltipAlign ?? 'top'}>
					<button type="button" className="vu-knopf" aria-label={KNOEPFE[r][0]} disabled={r === 'first' || r === 'previous' ? s.seite <= 1 : s.seite >= s.anzahl} onClick={(e) => s.gehe(e.nativeEvent, ziel(r, s.seite, s.anzahl))}>
						<span aria-hidden="true">{KNOEPFE[r][1]}</span>
					</button>
				</Tipp>
			</li>
		);
	return (
		<Rahmen p={p} s={s}>
			<ul className="pg-liste">
				{richtung('first')}
				{richtung('previous')}
				{eintraege(s.seite, s.anzahl, p.boundaryCount, p.siblingCount).map((n, i) =>
					n === 'luecke' ? (
						<li key={`l${i}`} aria-hidden="true">
							…
						</li>
					) : (
						<li key={n}>
							<button type="button" className="vu-knopf" aria-current={n === s.seite ? 'page' : undefined} aria-description={`${TEXTE.seite} ${zahl(n)}`} onClick={n === s.seite ? undefined : (e) => s.gehe(e.nativeEvent, n)}>
								{zahl(n)}
							</button>
						</li>
					),
				)}
				{richtung('next')}
				{richtung('last')}
			</ul>
		</Rahmen>
	);
}

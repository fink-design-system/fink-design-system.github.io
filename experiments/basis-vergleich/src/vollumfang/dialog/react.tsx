/** Von den React-Basen geteilt: Steuerung, Ref-Methoden und Inhalt (blank oder Karte). */
import { useImperativeHandle, useRef, useState, type ElementType, type ReactNode, type Ref } from 'react';
import { flushSync } from 'react-dom';
import { SCHLIESSEN, steuerung, type Eigenschaften } from './logik';
import { klartext } from '../input-text/logik';
import { Text, Ueberschrift } from '../basis/text';
import { Knopf } from '../basis/knopf';
import type { Tipp } from '../input-text/teile';
import '../basis/basis.css';
import './stil.css';

export type Methoden = Pick<ReturnType<typeof steuerung>, 'show' | 'showModal' | 'openModal' | 'close' | 'closeModal'>;
export type DialogProps = Eigenschaften & { ref?: Ref<Methoden>; children?: ReactNode };

export function useDialog(p: DialogProps) {
	const [modus, setModus] = useState<'modal' | 'offen' | null>(null);
	const aktuell = useRef(p);
	aktuell.current = p;
	const [s] = useState(() => steuerung(() => aktuell.current, (m) => flushSync(() => setModus(m))));
	useImperativeHandle(p.ref, () => s, [s]);
	const karte = p.variant === 'card';
	const attribute = {
		className: `dg${karte ? ' dg--card' : ''}`,
		style: { width: p.width ?? '100%' },
		'aria-label': karte ? undefined : klartext(p.label),
		'aria-modal': modus === 'modal',
		onKeyDown: (e: React.KeyboardEvent) => s.taste(e.nativeEvent),
	};
	return { modus, karte, attribute, ...s };
}

export function Inhalt({ p, karte, titelId, close, Tipp, Titel }: { p: DialogProps; karte: boolean; titelId?: string; close: () => void; Tipp: Tipp; Titel?: ElementType<{ children: ReactNode; asChild?: boolean }> }) {
	if (!karte) return <>{p.children}</>;
	const ueberschrift = (
		<Ueberschrift level={p.level} {...(titelId ? { id: titelId } : {})} className="dg-titel">
			<Text label={p.label} />
		</Ueberschrift>
	);
	return (
		<>
			<div className="dg-kopf">
				{Titel ? (
					<Titel asChild>{ueberschrift}</Titel>
				) : (
					ueberschrift
				)}
				<Knopf Tipp={Tipp} text={SCHLIESSEN} zeichen="×" onClick={close} />
			</div>
			{p.children}
		</>
	);
}

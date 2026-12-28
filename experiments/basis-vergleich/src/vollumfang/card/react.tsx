/** Karte für die React-Basen: keine der drei Bibliotheken hat dafür einen Baustein. */
import { useId, useImperativeHandle, useRef, type ReactNode, type Ref } from 'react';
import { SCHLIESSEN, type Eigenschaften } from './logik';
import { Knopf } from '../basis/knopf';
import { Text, Ueberschrift } from '../basis/text';
import type { Tipp } from '../input-text/teile';
import '../basis/basis.css';
import './stil.css';

export interface Methoden {
	focus: (optionen?: FocusOptions) => void;
	click: () => void;
}

export function Karte({ Tipp, children, ref, ...p }: Eigenschaften & { Tipp: Tipp; children?: ReactNode; ref?: Ref<Methoden> }) {
	const id = useId();
	const link = useRef<HTMLAnchorElement>(null);
	useImperativeHandle(ref, () => ({ focus: (o) => link.current?.focus(o), click: () => link.current?.click() }), []);
	const titel = (
		<Ueberschrift level={p.level} id={id} className="kt-titel">
			<Text label={p.label} />
		</Ueberschrift>
	);
	return (
		<article className="kt" aria-labelledby={id}>
			{p.href ? (
				<a ref={link} className="kt-link" href={p.href} target={p.target || undefined} onFocus={(e) => p.on?.onFocus?.(e.nativeEvent)} onBlur={(e) => p.on?.onBlur?.(e.nativeEvent)}>
					{titel}
				</a>
			) : (
				titel
			)}
			{p.image && <img className="kt-bild" src={p.image.uri} alt={p.image.alt} />}
			<div>{children}</div>
			{p.hasCloser && <Knopf Tipp={Tipp} text={SCHLIESSEN} zeichen="✕" className="kt-zu" onClick={() => p.on?.onClose?.(new Event('Close'))} />}
		</article>
	);
}

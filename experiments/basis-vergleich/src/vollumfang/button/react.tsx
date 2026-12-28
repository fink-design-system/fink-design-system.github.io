/** Von den React-Basen geteilt: Inhalt, Ereignisse und Methoden des Knopfs. */
import { useEffect, useId, useImperativeHandle, useRef, type ReactNode, type Ref } from 'react';
import { attribute, klassen, marke, setzeAttribute, symbole, tippText, type Eigenschaften } from './logik';
import { gleicheAb } from '../input-text/logik';
import type { Tipp } from '../input-text/teile';
import './stil.css';

export type KnopfProps = Eigenschaften & { ref?: Ref<{ getValue: () => unknown; focus: () => void; click: () => void }>; children?: ReactNode };

function Inhalt({ p }: { p: KnopfProps }) {
	const s = symbole(p.icons);
	const zeichen = (seite: keyof typeof s) =>
		s[seite] && (
			<i
				className={`bt-symbol bt-symbol--${seite} ${s[seite]!.icon}`}
				style={s[seite]!.style}
				role={s[seite]!.label ? 'img' : undefined}
				aria-label={s[seite]!.label}
				aria-hidden={s[seite]!.label ? undefined : true}
			/>
		);
	const k = marke(p);
	const taste = p.accessKey || p.shortKey;
	return (
		<>
			{zeichen('top')}
			<span className="bt-zeile">
				{zeichen('left')}
				<span className="bt-text">
					{p.label === '' ? (
						p.children
					) : (
						<>
							{k.vor}
							{k.marke && <u>{k.marke}</u>}
							{k.nach}
						</>
					)}
				</span>
				{taste && (k.anhang || p.hideLabel) && (
					<kbd className="bt-taste" aria-hidden="true">
						{taste}
					</kbd>
				)}
				{zeichen('right')}
			</span>
			{zeichen('bottom')}
		</>
	);
}

export function useKnopf(p: KnopfProps) {
	const id = useId();
	const el = useRef<HTMLButtonElement>(null);
	const aktuell = useRef(p);
	aktuell.current = p;
	// Alle Attribute und Ereignisse direkt am Knopf: die Bausteine der Basen reichen nicht jedes davon durch.
	useEffect(() => {
		setzeAttribute(el.current!, attribute(p, id));
	});
	useEffect(() => {
		const knopf = el.current!;
		const maus = (e: Event) => aktuell.current.on?.onMouseDown?.(e);
		knopf.addEventListener('mousedown', maus);
		return () => knopf.removeEventListener('mousedown', maus);
	}, []);
	// Über Reacts onClick: React Aria löst bei Tastatur keinen nativen Klick am Lauscher vorbei aus.
	const klick = (e: { nativeEvent: Event }) => {
		// Wie bei KoliBri: submit und reset wirken nur auf das Formular.
		if ((p.type ?? 'button') !== 'button') return;
		gleicheAb(p.syncValueBySelector, String(p.value ?? ''));
		p.on?.onClick?.(e.nativeEvent, p.value);
	};
	useImperativeHandle(p.ref, () => ({ getValue: () => aktuell.current.value, focus: () => el.current?.focus(), click: () => el.current?.click() }), []);
	return { id, el, klick };
}

/** Rahmen um den Knopf der jeweiligen Basis: Tooltip bei verborgener Beschriftung und Beschreibung. */
export function Rahmen({ p, id, Tipp, children }: { p: KnopfProps; id: string; Tipp: Tipp; children: (inhalt: ReactNode) => ReactNode }) {
	const knopf = <span className="bt-anker">{children(<Inhalt p={p} />)}</span>;
	const tipp = tippText(p);
	return (
		<span className={klassen(p)}>
			{tipp ? (
				<Tipp text={tipp} align={p.tooltipAlign ?? 'top'}>
					{knopf}
				</Tipp>
			) : (
				knopf
			)}
			{p.ariaDescription?.trim() && (
				<span id={id} className="vu-nurlesen">
					{p.ariaDescription}
				</span>
			)}
		</span>
	);
}

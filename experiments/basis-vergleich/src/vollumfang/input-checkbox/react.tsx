/** Von den React-Basen geteilt: Zustand, Ereignisse, Meldungen und Methoden. */
import { useEffect, useId, useImperativeHandle, useMemo, useRef, useState, type ReactNode, type Ref } from 'react';
import { aria, attribute, klassen, modellwert, sendeMitEnter, zeichen, type Eigenschaften } from './logik';
import { TEXTE, ereignisse, gleicheAb, klartext, kuerzel, meldungsZeichen, methoden } from '../input-text/logik';
import { setzeAttribute } from '../button/logik';
import type { Tipp } from '../input-text/teile';
import '../input-text/stil.css';
import './stil.css';

export type KaestchenProps = Eigenschaften & { ref?: Ref<any>; children?: ReactNode };

export function useKaestchen(p: KaestchenProps) {
	const id = useId();
	const wurzel = useRef<HTMLDivElement>(null);
	const aktuell = useRef(p);
	aktuell.current = p;
	const [an, setAn] = useState(!!p.checked);
	const [halb, setHalb] = useState(!!p.indeterminate);
	const [beruehrt, setBeruehrt] = useState(!!p.touched);
	const [imFokus, setImFokus] = useState(false);
	const stand = useRef(an);
	stand.current = an;
	const feld = () => wurzel.current?.querySelector<HTMLInputElement>('input[type="checkbox"]');
	const e = useMemo(
		() =>
			ereignisse(
				() => wurzel.current,
				() => aktuell.current as any,
				() => setBeruehrt(true),
				setImFokus,
			),
		[],
	);

	useEffect(() => setAn(!!p.checked), [p.checked]);
	useEffect(() => setHalb(!!p.indeterminate), [p.indeterminate]);
	useEffect(() => setBeruehrt(!!p.touched), [p.touched]);
	useEffect(() => gleicheAb(p.syncValueBySelector, String(modellwert(p, an) ?? '')), [p.syncValueBySelector, p.value, an]);
	useEffect(() => {
		const el = feld()!;
		el.indeterminate = halb;
		el.required = !!p.required;
		setzeAttribute(el, attribute(id, p, beruehrt, klartext(p.label)));
		if (p.hideLabel) el.removeAttribute('aria-labelledby');
	});
	useEffect(() => {
		const el = wurzel.current!;
		const nur = (f: (ev: any) => void) => (ev: Event) => (ev.target as Element).matches('input[type="checkbox"]') && f(ev);
		const lauscher: [string, (ev: any) => void][] = [
			['focusin', nur(e.focus)],
			['focusout', e.blur],
			['click', nur((ev) => aktuell.current.on?.onClick?.(ev))],
			['keydown', nur((ev) => (aktuell.current.on?.onKeyDown?.(ev), sendeMitEnter(ev)))],
		];
		lauscher.forEach(([n, f]) => el.addEventListener(n, f));
		return () => lauscher.forEach(([n, f]) => el.removeEventListener(n, f));
	}, [e]);
	useImperativeHandle(p.ref, () => ({ ...methoden(feld), getValue: () => modellwert(aktuell.current, stand.current) }), []);

	/** Von der Basis gerufen, wenn das Kästchen umgeschaltet wird. */
	const schalte = (neu: boolean) => {
		setAn(neu);
		stand.current = neu;
		setHalb(false);
		const ev = new Event('input');
		Object.defineProperty(ev, 'target', { value: feld() });
		p.on?.onInput?.(ev, modellwert(p, neu));
		p.on?.onChange?.(ev, modellwert(p, neu));
	};
	const m = aria(id, p, beruehrt).m;
	return { id, wurzel, an, halb, beruehrt, imFokus, schalte, expert: p.label === '', klassen: klassen(p, an, halb, m?._type) };
}
type Zustand = ReturnType<typeof useKaestchen>;

export function Zeichen({ p, z }: { p: KaestchenProps; z: Zustand }) {
	const s = zeichen(p, z.an, z.halb);
	return (
		<span className={`cb-zeichen ${s.klasse}`} aria-hidden="true">
			{s.text}
		</span>
	);
}

export function Beschriftung({ p }: { p: KaestchenProps }) {
	if (p.label === '') return <>{p.children}</>;
	const k = kuerzel(klartext(p.label), p as any);
	return (
		<>
			{typeof p.label === 'string' ? (
				<>
					{k.vor}
					{k.marke && <u>{k.marke}</u>}
					{k.nach}
					{k.anhang && <kbd aria-hidden="true">{k.anhang}</kbd>}
				</>
			) : (
				p.label.map((s, i) => (
					<span key={i} lang={s.lang}>
						{s.text}
					</span>
				))
			)}
		</>
	);
}

export function Rahmen({ p, z, Tipp, Info, children }: { p: KaestchenProps; z: Zustand; Tipp: Tipp; Info: (x: any) => ReactNode; children: ReactNode }) {
	const a = aria(z.id, p, z.beruehrt);
	const kasten = <span className="cb-anker">{children}</span>;
	return (
		<div ref={z.wurzel} className={z.klassen}>
			<div className="cb-zeile">
				{p.hideLabel && !z.expert ? (
					<Tipp text={[klartext(p.label), p.accessKey || p.shortKey].filter(Boolean).join(' ')} align={p.tooltipAlign ?? 'top'}>
						{kasten}
					</Tipp>
				) : (
					kasten
				)}
				{p.infoPopover && !z.expert && <Info p={{ infoPopover: p.infoPopover }} />}
			</div>
			{a.m && (
				<div
					role={!p.hideMsg && (a.m._alert ?? (z.beruehrt && !z.imFokus)) ? 'alert' : undefined}
					className={p.hideMsg ? 'tf-nurlesen' : `tf-meldung tf-meldung--${a.m._type}`}
				>
					<span aria-hidden="true">{meldungsZeichen(a.m._type)} </span>
					<span className="tf-nurlesen">{TEXTE.imFeld(klartext(p.label))}</span>
					<span id={`${z.id}-msg`}>{a.m._description}</span>
				</div>
			)}
			{p.hint && (
				<span id={`${z.id}-hint`} className="tf-hinweis">
					{p.hint}
				</span>
			)}
		</div>
	);
}

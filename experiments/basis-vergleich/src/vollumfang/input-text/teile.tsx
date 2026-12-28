/**
 * React-Teile, die die drei React-Basen teilen: Zustand, Verdrahtung und alles, wofür keine der Bibliotheken
 * einen Baustein hat (Meldungsarten, Zähler, Symbole, Zusatzknopf, Vorschläge). Wird jeder Basis angerechnet.
 */
import { useEffect, useId, useImperativeHandle, useMemo, useRef, useState, type ComponentType, type InputHTMLAttributes, type ReactElement, type ReactNode, type Ref } from 'react';
import { TEXTE, Zaehler, aria, eingabeAttribute, ereignisse, gleicheAb, klartext, kuerzel, meldung, meldungsZeichen, methoden, sichtbarerZaehler, symbol, type Ausrichtung, type Eigenschaften, type Methoden } from './logik';

export type TextfeldProps = Eigenschaften & { ref?: Ref<Methoden>; children?: ReactNode };
/** Der Tooltip der jeweiligen Basis; er umschließt genau ein Element. */
export type Tipp = ComponentType<{ text: string; align: Ausrichtung; children: ReactElement }>;

export function useTextfeld(p: TextfeldProps) {
	const id = useId();
	const feld = useRef<HTMLInputElement>(null);
	const wurzel = useRef<HTMLDivElement>(null);
	const aktuell = useRef(p);
	aktuell.current = p;
	const [wert, setWert] = useState(p.value ?? '');
	const [beruehrt, setBeruehrt] = useState(!!p.touched);
	const [imFokus, setImFokus] = useState(false);
	const zaehler = useMemo(() => new Zaehler(), []);
	const e = useMemo(() => ereignisse(() => wurzel.current, () => aktuell.current, () => setBeruehrt(true), setImFokus), []);

	useEffect(() => setWert(p.value ?? ''), [p.value]);
	useEffect(() => setBeruehrt(!!p.touched), [p.touched]);
	useEffect(() => gleicheAb(p.syncValueBySelector, wert), [p.syncValueBySelector, wert]);
	useEffect(() => zaehler.zeige(aktuell.current, wert), [zaehler, wert]);
	useEffect(() => zaehler.zeige(aktuell.current, feld.current?.value ?? '', true), [zaehler, p.hasCounter, p.maxLength, p.maxLengthBehavior]);
	useEffect(() => () => zaehler.ende(), [zaehler]);
	// Reacts onChange ist das native input-Ereignis; das native change (bestätigte Änderung) braucht einen eigenen Lauscher.
	useEffect(() => {
		const el = feld.current;
		const change = (ev: Event) => aktuell.current.on?.onChange?.(ev, el!.value);
		el?.addEventListener('change', change);
		return () => el?.removeEventListener('change', change);
	}, []);
	// Verlassen des ganzen Bausteins, auch von einem seiner Knöpfe aus.
	useEffect(() => {
		const el = wurzel.current;
		el?.addEventListener('focusout', e.blur);
		return () => el?.removeEventListener('focusout', e.blur);
	}, [e]);
	useImperativeHandle(p.ref, () => methoden(() => feld.current), []);

	const eingabe = (ev: Event, neu: string) => {
		setWert(neu);
		p.on?.onInput?.(ev, neu);
	};
	const leeren = () => {
		const el = feld.current!;
		el.value = '';
		const ev = new Event('input');
		Object.defineProperty(ev, 'target', { value: el });
		eingabe(ev, '');
		p.on?.onChange?.(ev, '');
		el.focus();
	};

	const { 'aria-describedby': describedBy, autocapitalize, autocorrect, autocomplete, maxlength, accesskey, ...rest } = eingabeAttribute(id, p, beruehrt);
	const attribute: InputHTMLAttributes<HTMLInputElement> & { ref: Ref<HTMLInputElement> } = {
		...rest,
		ref: feld,
		className: 'tf-eingabe',
		value: wert,
		readOnly: !!p.readOnly,
		spellCheck: p.spellCheck,
		autoCapitalize: autocapitalize,
		autoCorrect: autocorrect,
		autoComplete: autocomplete,
		maxLength: maxlength,
		accessKey: accesskey,
		list: p.suggestions?.length ? `${id}-list` : undefined,
		'aria-describedby': describedBy,
		onChange: (ev) => eingabe(ev.nativeEvent, ev.target.value),
		onFocus: (ev) => {
			e.focus(ev.nativeEvent);
			zaehler.erneut(p, wert);
		},
		onClick: (ev) => p.on?.onClick?.(ev.nativeEvent),
		onKeyDown: (ev) => {
			p.on?.onKeyDown?.(ev.nativeEvent);
			if (p.maxLength !== undefined && p.maxLengthBehavior !== 'soft' && wert.length >= p.maxLength && ev.key.length === 1 && !ev.ctrlKey && !ev.metaKey && !ev.altKey)
				zaehler.erneut(p, wert);
		},
	};
	const klassen = ['tf', p.required && 'tf--pflicht', p.variant && `tf--${p.variant}`, p.hideLabel && 'tf--ohne-label', aria(id, p, beruehrt).m && `tf--${meldung(p.msg)!._type}`].filter(Boolean).join(' ');
	return { id, attribute, klassen, wurzel, feld, wert, beruehrt, imFokus, zaehler, eingabe, leeren, expert: p.label === '' };
}
type Zustand = ReturnType<typeof useTextfeld>;

/** Inhalt der Beschriftung: Sprachabschnitte, Tastenkürzel oder der freie Inhalt, dazu „(schreibgeschützt)". */
export function LabelInhalt({ p }: { p: TextfeldProps }) {
	if (p.label === '') return <>{p.children}</>;
	const k = typeof p.label === 'string' ? kuerzel(p.label, p) : null;
	return (
		<>
			{typeof p.label === 'string' ? (
				<span>
					{k!.vor}
					{k!.marke && <u>{k!.marke}</u>}
					{k!.nach}
					{k!.anhang && <kbd aria-hidden="true">{k!.anhang}</kbd>}
				</span>
			) : (
				<span>
					{p.label.map((s, i) => (
						<span key={i} lang={s.lang}>
							{s.text}
						</span>
					))}
				</span>
			)}
			{p.readOnly && <span aria-hidden="true"> ({TEXTE.schreibgeschuetzt})</span>}
		</>
	);
}

function Symbol({ p, seite }: { p: TextfeldProps; seite: 'left' | 'right' }) {
	const s = symbol(p.icons, seite);
	return s ? <i className={`tf-symbol ${s.icon}`} style={s.style} role={s.label ? 'img' : undefined} aria-label={s.label} aria-hidden={s.label ? undefined : true} /> : null;
}

function Knopf({ Tipp, text, icons, ohneText, disabled, onClick }: { Tipp: Tipp; text: string; icons?: string; ohneText: boolean; disabled?: boolean; onClick?: (e: Event) => void }) {
	const knopf = (
		<button type="button" className="tf-knopf" disabled={disabled} aria-label={ohneText ? text : undefined} onClick={(e) => onClick?.(e.nativeEvent)}>
			{icons && <i className={`tf-symbol ${icons}`} aria-hidden="true" />}
			{ohneText ? !icons && <span aria-hidden="true">✕</span> : text}
		</button>
	);
	return ohneText ? (
		<Tipp text={text} align="top">
			{knopf}
		</Tipp>
	) : (
		knopf
	);
}

/** Zeile mit Symbolen, Feld, Zusatzknopf, Löschknopf und Vorschlagsliste. */
export function Zeile({ p, z, Tipp, children }: { p: TextfeldProps; z: Zustand; Tipp: Tipp; children: ReactElement }) {
	const s = p.smartButton;
	return (
		<div className="tf-zeile">
			<Symbol p={p} seite="left" />
			{p.hideLabel && !z.expert ? (
				<Tipp text={[klartext(p.label), p.accessKey || p.shortKey].filter(Boolean).join(' ')} align={p.tooltipAlign ?? 'top'}>
					{children}
				</Tipp>
			) : (
				children
			)}
			{s && <Knopf Tipp={Tipp} text={s._label} icons={s._icons} ohneText={s._hideLabel !== false} disabled={s._disabled ?? p.disabled} onClick={s._on?.onClick} />}
			<Symbol p={p} seite="right" />
			{p.type === 'search' && !p.disabled && !p.readOnly && z.wert && <Knopf Tipp={Tipp} text={TEXTE.leeren} ohneText onClick={z.leeren} />}
			{p.suggestions?.length ? (
				<datalist id={`${z.id}-list`}>
					{p.suggestions.map((v) => (
						<option key={v} value={v} />
					))}
				</datalist>
			) : null}
		</div>
	);
}

/** Alles unter dem Feld: Zähler, Meldung, Hinweis und der Hinweis auf die Zeichengrenze. */
export function Fuss({ p, z }: { p: TextfeldProps; z: Zustand }) {
	const a = aria(z.id, p, z.beruehrt);
	return (
		<>
			{sichtbarerZaehler(p) && (
				<div>
					<span aria-hidden="true" className="tf-zaehler" ref={(el) => void (z.zaehler.sichtbar = el)} />
					<span aria-live="polite" className="tf-nurlesen" ref={(el) => void (z.zaehler.ansage = el)} />
				</div>
			)}
			{a.m && (
				<div role={!p.hideMsg && (a.m._alert ?? (z.beruehrt && !z.imFokus)) ? 'alert' : undefined} className={p.hideMsg ? 'tf-nurlesen' : `tf-meldung tf-meldung--${a.m._type}`}>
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
			{a.grenzeHinweis && (
				<span id={`${z.id}-grenze`} className="tf-nurlesen">
					{TEXTE.grenze(p.maxLength!)}
				</span>
			)}
		</>
	);
}

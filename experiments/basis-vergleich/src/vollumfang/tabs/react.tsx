/** Von den React-Basen geteilt: Zustand, Methoden, Inhalt eines Reiters und der Knopf für neue Reiter. */
import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from 'react';
import { NEU, gueltig, melde, type Eigenschaften, type Reiter } from './logik';
import '../basis/basis.css';
import './stil.css';

export interface Methoden {
	focus: (optionen?: FocusOptions) => void;
	click: () => void;
}
export type TabsProps = Eigenschaften & { ref?: Ref<Methoden>; children?: ReactNode };

export function useReiter(p: TabsProps) {
	const wurzel = useRef<HTMLDivElement>(null);
	const [wahl, setWahl] = useState(p.selected ?? 0);
	useEffect(() => setWahl(p.selected ?? 0), [p.selected]);
	const aktiv = () => wurzel.current?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
	useImperativeHandle(p.ref, () => ({ focus: (o) => aktiv()?.focus(o), click: () => aktiv()?.click() }), []);
	const waehle = (index: number) => {
		setWahl(index);
		melde(p, new Event('select'), index);
	};
	return { wurzel, wahl: gueltig(p.tabs, wahl), waehle };
}

export const Inhalt = ({ reiter }: { reiter: Reiter }) => (
	<>
		{reiter._icons && <i className={`tb-symbol ${reiter._icons}`} aria-hidden="true" />}
		{reiter._hideLabel ? !reiter._icons && <span aria-hidden="true">{reiter._label[0]}</span> : reiter._label}
	</>
);

export const Neu = ({ p }: { p: TabsProps }) =>
	p.hasCreateButton ? (
		<button type="button" className="vu-knopf" onClick={(e) => p.on?.onCreate?.(e.nativeEvent)}>
			<span aria-hidden="true">+</span> {NEU}
		</button>
	) : null;

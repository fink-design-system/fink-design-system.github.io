import { Button, Calendar, CalendarCell, CalendarGrid, CalendarStateContext, Heading } from 'react-aria-components';
import { CalendarDate, getLocalTimeZone, parseDate, today } from '@internationalized/date';
import { useContext, useEffect, useId, useState, type KeyboardEvent, type ReactNode } from 'react';
import { texte } from './texte';
import type { Eigenschaften } from './logik';
import './stil.css';

/** Wochenenden gelten als gesperrt, wie in der Vorgabe (_disableWeekends). */
function wochenende(date: any) {
	const tag = date.toDate('UTC').getUTCDay();
	return tag === 0 || tag === 6;
}

/**
 * Die Vorgabe führt Pos1 und Ende an Wochenanfang und -ende; React Aria folgt dem APG-Muster und springt an
 * Monatsanfang und -ende. Der Baustein fängt beide Tasten deshalb vor React Aria ab. Das geht nur an einem
 * eigenen Element: Tastaturereignisse an CalendarGrid verwirft React Aria.
 */
function WochenSprung({ children }: { children: (datum: any) => any }) {
	const zustand = useContext(CalendarStateContext);
	return (
		<div
			onKeyDownCapture={(ereignis: KeyboardEvent) => {
				if (ereignis.key !== 'Home' && ereignis.key !== 'End') return;
				ereignis.preventDefault();
				ereignis.stopPropagation();
				const fokus = zustand?.focusedDate;
				if (!fokus) return;
				const versatz = (fokus.toDate('UTC').getUTCDay() + 6) % 7;
				zustand.setFocusedDate(fokus.add({ days: ereignis.key === 'Home' ? -versatz : 6 - versatz }));
			}}
		>
			<CalendarGrid weekdayStyle="short">{children}</CalendarGrid>
		</div>
	);
}

/**
 * Monatskalender auf React Aria. Den zugänglichen Namen des Tages setzt React Aria selbst (gleiche Form wie
 * die Vorgabe) und lässt ihn nicht erweitern, auch aria-*-Merkmale an der Zelle filtert es heraus: Die
 * Erklärung einer Markierung bekommt der Tag deshalb nach dem Rendern als Beschreibung.
 */
export function Baustein({ label, value, min, max, disableWeekends = false, markers = [], markerLabel = '', onFinkChange }: Eigenschaften) {
	const [gewaehlt, setGewaehlt] = useState<any>(value ? parseDate(value) : null);
	const [fokus, setFokus] = useState<any>(value ? parseDate(value) : today(getLocalTimeZone()));
	useEffect(() => {
		setGewaehlt(value ? parseDate(value) : null);
		if (value) setFokus(parseDate(value));
	}, [value]);
	const erklaerungId = useId();
	return (
		<Calendar
			className="sp-calendar"
			aria-label={label}
			value={gewaehlt}
			onChange={(datum) => {
				setGewaehlt(datum);
				onFinkChange?.(datum?.toString() ?? '');
			}}
			focusedValue={fokus}
			onFocusChange={setFokus}
			minValue={min ? parseDate(min) : undefined}
			maxValue={max ? parseDate(max) : undefined}
			isDateUnavailable={disableWeekends ? wochenende : undefined}
		>
			<header className="sp-calendar-head">
				<Button className="sp-calendar-nav" slot="previous" aria-label={texte.prev}>
					<span aria-hidden="true">&lt;</span>
				</Button>
				<Heading className="sp-calendar-title" />
				<Button className="sp-calendar-nav" slot="next" aria-label={texte.next}>
					<span aria-hidden="true">&gt;</span>
				</Button>
			</header>
			<WochenSprung>
				{(datum) => {
					const markiert = markers.includes(datum.toString());
					return (
						<CalendarCell
							key={datum.toString()}
							date={datum}
							className={({ isUnavailable, isSelected }) => `sp-day${isUnavailable ? ' sp-day--disabled' : ''}${isSelected ? ' sp-day--selected' : ''}${markiert ? ' sp-day--marked' : ''}`}
							ref={(zelle) => {
								if (markiert) zelle?.querySelector('[role="button"]')?.setAttribute('aria-describedby', erklaerungId);
							}}
						/>
					);
				}}
			</WochenSprung>
			{markerLabel && markers.length > 0 && (
				<p className="sp-legend">
					<span className="sp-marker" aria-hidden="true" /> <span id={erklaerungId}>{markerLabel}</span>
				</p>
			)}
		</Calendar>
	);
}

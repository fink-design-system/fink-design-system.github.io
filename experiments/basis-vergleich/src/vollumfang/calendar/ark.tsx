import { DatePicker, parseDate, useLocaleContext } from '@ark-ui/react';
import { DateFormatter, getLocalTimeZone, today, type CalendarDate } from '@internationalized/date';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { texte } from './texte';
import type { Eigenschaften } from './logik';
import './stil.css';

/** Wochenenden gelten als gesperrt, wie in der Vorgabe (_disableWeekends). */
const wochenende = (date: any) => [0, 6].includes(date.toDate('UTC').getUTCDay());

/**
 * Monatskalender auf Ark UI. Raster, Tastaturführung und Grenzen kommen von Ark; die Bedienwörter sind
 * deutsch und der Tag trägt seinen vollen Namen als Beschriftung. Nur Pos1 und Ende weichen ab: Ark folgt
 * dem APG-Muster (Monatsanfang und -ende), die Vorgabe verlangt Wochenanfang und -ende.
 */
export function Baustein({ label, value, min, max, disableWeekends = false, markers = [], markerLabel = '', onFinkChange }: Eigenschaften) {
	const [gewaehlt, setGewaehlt] = useState<any[]>(value ? [parseDate(value)] : []);
	const [fokus, setFokus] = useState<any>(value ? parseDate(value) : today(getLocalTimeZone()));
	useEffect(() => {
		setGewaehlt(value ? [parseDate(value)] : []);
		if (value) setFokus(parseDate(value));
	}, [value]);
	const bereich = useRef<HTMLDivElement>(null);
	const { locale } = useLocaleContext();
	const tagLang = new DateFormatter(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
	const markiert = (tag: any) => markers.includes(tag.toString());
	return (
		<DatePicker.Root
			role="group"
			aria-label={label}
			className="sp-calendar"
			inline
			value={gewaehlt}
			onValueChange={(e) => {
				setGewaehlt(e.value);
				onFinkChange?.(e.value[0]?.toString() ?? '');
			}}
			focusedValue={fokus}
			onFocusChange={(e) => setFokus(e.focusedValue)}
			startOfWeek={1}
			min={min ? parseDate(min) : undefined}
			max={max ? parseDate(max) : undefined}
			isDateUnavailable={disableWeekends ? wochenende : undefined}
			translations={{
				dayCell(state) {
					return tagLang.format(state.value.toDate('UTC')) + (markiert(state.value) ? `, ${markerLabel}` : '');
				},
				prevTrigger: () => texte.prev,
				nextTrigger: () => texte.next,
				content: texte.inhalt,
			}}
		>
			<DatePicker.Content>
				<DatePicker.Context>
					{(api) => (
						<>
								<DatePicker.ViewControl className="sp-calendar-head">
									<DatePicker.PrevTrigger className="sp-calendar-nav">
										<span aria-hidden="true">&lt;</span>
									</DatePicker.PrevTrigger>
									<h2 className="sp-calendar-title">{api.visibleRangeText.formatted}</h2>
									<DatePicker.NextTrigger className="sp-calendar-nav">
										<span aria-hidden="true">&gt;</span>
									</DatePicker.NextTrigger>
								</DatePicker.ViewControl>
							{/* Pos1 und Ende vor Ark abfangen: Wochenanfang und -ende statt Monatsanfang und -ende. */}
							<div
								ref={bereich}
								onKeyDownCapture={(ereignis: KeyboardEvent) => {
									if (ereignis.key !== 'Home' && ereignis.key !== 'End') return;
									ereignis.preventDefault();
									ereignis.stopPropagation();
									const fokus = api.focusedValue;
									if (!fokus) return;
									const versatz = (fokus.toDate('UTC').getUTCDay() + 6) % 7;
									const ziel = fokus.add({ days: ereignis.key === 'Home' ? -versatz : 6 - versatz });
									api.setFocusedValue(ziel);
									// Ark setzt hier nur den Fokuswert; der Fokus im Dokument folgt erst nach dem Rendern.
									requestAnimationFrame(() => bereich.current?.querySelector<HTMLElement>(`[data-part="table-cell-trigger"][data-value="${ziel.toString()}"]`)?.focus());
								}}
							>
								<DatePicker.View view="day">
									<DatePicker.Table className="sp-calendar-table">
										<DatePicker.TableHead>
											<DatePicker.TableRow>
												{api.weekDays.map((tag) => (
													<DatePicker.TableHeader key={tag.value.toString()}>{tag.short}</DatePicker.TableHeader>
												))}
											</DatePicker.TableRow>
										</DatePicker.TableHead>
										<DatePicker.TableBody>
											{api.weeks.map((woche, w) => (
												<DatePicker.TableRow key={w}>
													{woche.map((tag, t) => (
														<DatePicker.TableCell key={t} value={tag}>
															<DatePicker.TableCellTrigger className={markiert(tag) ? 'sp-day sp-day--marked' : 'sp-day'}>{tag.day}</DatePicker.TableCellTrigger>
														</DatePicker.TableCell>
													))}
												</DatePicker.TableRow>
											))}
										</DatePicker.TableBody>
									</DatePicker.Table>
								</DatePicker.View>
							</div>
							{markerLabel && markers.length > 0 && (
								<p className="sp-legend">
									<span className="sp-marker" aria-hidden="true"></span> {markerLabel}
								</p>
							)}
						</>
					)}
				</DatePicker.Context>
			</DatePicker.Content>
		</DatePicker.Root>
	);
}

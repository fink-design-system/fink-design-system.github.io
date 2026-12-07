import { DatePicker, parseDate, useLocaleContext } from '@ark-ui/react';
import { DateFormatter, type CalendarDate } from '@internationalized/date';
import { useRef, useState, type KeyboardEvent } from 'react';
import { texte } from './texte';

export interface MonatskalenderProps {
	label: string;
	/** Gewähltes Datum (JJJJ-MM-TT). */
	value: string;
	min: string;
	max: string;
	disableWeekends?: boolean;
	/** Markierte Tage (JJJJ-MM-TT). */
	markers?: string[];
	/** Erklärung der Markierung, zum Beispiel „freie Termine“. */
	markerLabel?: string;
	onChange?: (iso: string) => void;
}

/** Wochenenden gelten als gesperrt, wie in der Vorgabe (_disableWeekends). */
const wochenende = (date: CalendarDate) => [0, 6].includes(date.toDate('UTC').getUTCDay());

/**
 * Monatskalender auf Ark UI. Raster, Tastaturführung und Grenzen kommen von Ark; die Bedienwörter sind
 * deutsch und der Tag trägt seinen vollen Namen als Beschriftung. Nur Pos1 und Ende weichen ab: Ark folgt
 * dem APG-Muster (Monatsanfang und -ende), die Vorgabe verlangt Wochenanfang und -ende.
 */
export function Monatskalender({ label, value, min, max, disableWeekends = false, markers = [], markerLabel = '', onChange }: MonatskalenderProps) {
	const [gewaehlt, setGewaehlt] = useState<CalendarDate[]>([parseDate(value)]);
	const bereich = useRef<HTMLDivElement>(null);
	const { locale } = useLocaleContext();
	const tagLang = new DateFormatter(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
	const markiert = (tag: CalendarDate) => markers.includes(tag.toString());
	return (
		<DatePicker.Root
			role="group"
			aria-label={label}
			className="sp-calendar"
			inline
			value={gewaehlt}
			onValueChange={(e) => {
				setGewaehlt(e.value as CalendarDate[]);
				onChange?.(e.value[0]?.toString() ?? '');
			}}
			min={parseDate(min)}
			max={parseDate(max)}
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
									requestAnimationFrame(() => bereich.current?.querySelector(`[data-part="table-cell-trigger"][data-value="${ziel.toString()}"]`)?.focus());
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
							<p className="sp-legend">
								<span className="sp-marker" aria-hidden="true"></span> {markerLabel}
							</p>
						</>
					)}
				</DatePicker.Context>
			</DatePicker.Content>
		</DatePicker.Root>
	);
}

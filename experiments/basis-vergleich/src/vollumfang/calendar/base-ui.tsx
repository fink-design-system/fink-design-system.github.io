/** Kalender mit Base UI: Die Bibliothek hat keinen; Raster und Tastaturführung sind selbst gebaut, nur die Knöpfe kommen von Base UI. */
import { Button } from '@base-ui/react';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { texte } from './texte';
import type { Eigenschaften } from './logik';
import './stil.css';

const TAG = 86_400_000;
const iso = (zeit: number) => new Date(zeit).toISOString().slice(0, 10);
const zeit = (s?: string) => (s ? Date.parse(`${s}T00:00:00Z`) : undefined);
const heute = () => {
	const d = new Date();
	return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
};
/** Wochentag mit Montag = 0. */
const wochentag = (z: number) => (new Date(z).getUTCDay() + 6) % 7;

function monate(z: number, n: number) {
	const d = new Date(z);
	const ziel = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1);
	const letzter = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n + 1, 0)).getUTCDate();
	return ziel + (Math.min(d.getUTCDate(), letzter) - 1) * TAG;
}

const form = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('de-DE', { timeZone: 'UTC', ...o });
const TITEL = form({ month: 'long', year: 'numeric' });
const LANG = form({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const KURZ = form({ weekday: 'short' });
const NAME = form({ weekday: 'long' });

export function Baustein({ label, value, min, max, disableWeekends, markers = [], markerLabel, onFinkChange }: Eigenschaften) {
	const id = useId();
	const raster = useRef<HTMLTableElement>(null);
	const nachfassen = useRef(false);
	const [wahl, setWahl] = useState(zeit(value));
	const [fokus, setFokus] = useState(zeit(value) ?? heute());

	useEffect(() => {
		setWahl(zeit(value));
		if (value) setFokus(zeit(value)!);
	}, [value]);
	useEffect(() => {
		if (!nachfassen.current) return;
		nachfassen.current = false;
		raster.current?.querySelector<HTMLElement>('button[tabindex="0"]')?.focus();
	}, [fokus]);

	const gesperrt = (z: number) => z < (zeit(min) ?? -Infinity) || z > (zeit(max) ?? Infinity) || (!!disableWeekends && wochentag(z) > 4);
	const waehle = (z: number) => {
		if (gesperrt(z)) return;
		setWahl(z);
		setFokus(z);
		onFinkChange?.(iso(z));
	};
	const taste = (e: KeyboardEvent) => {
		const jahr = e.shiftKey ? 12 : 1;
		const ziele: Record<string, () => number> = {
			ArrowLeft: () => fokus - TAG,
			ArrowRight: () => fokus + TAG,
			ArrowUp: () => fokus - 7 * TAG,
			ArrowDown: () => fokus + 7 * TAG,
			Home: () => fokus - wochentag(fokus) * TAG,
			End: () => fokus + (6 - wochentag(fokus)) * TAG,
			PageUp: () => monate(fokus, -jahr),
			PageDown: () => monate(fokus, jahr),
		};
		if (ziele[e.key]) {
			e.preventDefault();
			nachfassen.current = true;
			setFokus(ziele[e.key]());
		} else if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			waehle(fokus);
		}
	};

	const d = new Date(fokus);
	const erster = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
	const beginn = erster - wochentag(erster) * TAG;
	const wochen = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, t) => beginn + (w * 7 + t) * TAG));

	return (
		<div className="kal" role="group" aria-label={label}>
			<div className="kal-kopf">
				<Button className="kal-knopf" aria-label={texte.prev} onClick={() => setFokus(monate(fokus, -1))}>
					<span aria-hidden="true">&lt;</span>
				</Button>
				<h2 className="kal-titel" id={id} aria-live="polite">
					{TITEL.format(erster)}
				</h2>
				<Button className="kal-knopf" aria-label={texte.next} onClick={() => setFokus(monate(fokus, 1))}>
					<span aria-hidden="true">&gt;</span>
				</Button>
			</div>
			<table ref={raster} className="kal-raster" role="grid" aria-labelledby={id} onKeyDown={taste}>
				<thead>
					<tr>
						{wochen[0].map((z) => (
							<th key={z} scope="col" abbr={NAME.format(z)}>
								{KURZ.format(z).replace('.', '')}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{wochen.map((woche) => (
						<tr key={woche[0]}>
							{woche.map((z) => {
								const markiert = markers.includes(iso(z)) && !gesperrt(z);
								return (
									<td key={z} role="gridcell" aria-selected={z === wahl}>
										<button
											type="button"
											className={['kal-tag', new Date(z).getUTCMonth() !== d.getUTCMonth() && 'kal-tag--aussen', z === wahl && 'kal-tag--gewaehlt', markiert && 'kal-tag--markiert'].filter(Boolean).join(' ')}
											tabIndex={z === fokus ? 0 : -1}
											aria-disabled={gesperrt(z) || undefined}
											aria-current={z === heute() ? 'date' : undefined}
											aria-label={`${LANG.format(z)}${markiert && markerLabel ? `, ${markerLabel}` : ''}`}
											onClick={() => waehle(z)}
											onFocus={() => setFokus(z)}
										>
											{new Date(z).getUTCDate()}
										</button>
									</td>
								);
							})}
						</tr>
					))}
				</tbody>
			</table>
			{markerLabel && markers.length > 0 && (
				<p className="kal-legende">
					<span className="kal-punkt" aria-hidden="true" /> {markerLabel}
				</p>
			)}
		</div>
	);
}

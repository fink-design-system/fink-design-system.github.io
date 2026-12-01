import { locale, t } from '../i18n';

/** Tönungen aus der Fink-Palette, theme- und kontrasttauglich über CSS-Klassen aufgelöst. */
export type SegmentTone = 'success' | 'primary' | 'primary-soft' | 'warning' | 'info' | 'neutral';

export interface SegmentBarSegment {
	/** Beschriftung in der Legende. */
	label: string;
	/** Absolutwert – Basis der Anteile. */
	value: number;
	/** Anzeigetext des Wertes, z. B. „41“ oder „35 KB“; Standard: gerundete Zahl. */
	display?: string;
	/** Tönung des Segments. */
	tone: SegmentTone;
}

export interface SegmentBarProps {
	/** Einheit hinter den Werten, z. B. „Komponenten“; entfällt, wenn die Segmente ihre Einheit selbst tragen. */
	unit?: string;
	/** Anzeigetext der Gesamtsumme, z. B. „577 KB“; Standard: Summe mit Einheit. */
	totalDisplay?: string;
	segments: SegmentBarSegment[];
}

const int = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
const percent = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });

/** Segmentierter Balken (gestapelt, horizontal) mit auslesbarer Legende; der Balken selbst ist Dekoration. */
export function SegmentBar({ unit, totalDisplay, segments }: SegmentBarProps) {
	const filled = segments.filter((segment) => segment.value > 0);
	const total = filled.reduce((sum, segment) => sum + segment.value, 0);
	return (
		<figure className="segment-chart">
			<div className="segment-bar" aria-hidden="true">
				{filled.map((segment) => {
					const share = Math.round((segment.value / total) * 1000) / 10;
					return (
						<span
							key={segment.label}
							className={`segment segment-tone-${segment.tone}`}
							style={{ flexGrow: segment.value }}
							title={`${segment.label}: ${percent.format(share)} %`}
						/>
					);
				})}
			</div>
			<ul className="segment-legend">
				{filled.map((segment) => {
					const share = Math.round((segment.value / total) * 1000) / 10;
					return (
						<li key={segment.label}>
							<span className={`segment-chip segment-tone-${segment.tone}`} aria-hidden="true" />
							{segment.label} <strong>{percent.format(share)} %</strong>
							<span className="muted">
								({segment.display ?? int.format(segment.value)}
								{unit ? ` ${t(unit)}` : ''})
							</span>
						</li>
					);
				})}
			</ul>
			<figcaption className="segment-total small muted">
				{t('Gesamt')}: {totalDisplay ?? `${int.format(total)}${unit ? ` ${t(unit)}` : ''}`}
			</figcaption>
		</figure>
	);
}

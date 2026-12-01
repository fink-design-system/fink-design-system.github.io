import { locale, t } from '../i18n';
import type { SegmentTone } from './SegmentBar';

export interface BarListRow {
	/** Beschriftung der Zeile, z. B. eine KoliBri-Version. */
	label: string;
	/** Absolutwert – Basis der Balkenlänge relativ zum Größtwert. */
	value: number;
	/** Anzeigetext des Wertes, z. B. „1.941 KB“; Standard: gerundete Zahl. */
	display?: string;
	/** Tönung des Balkens; Standard: primary. */
	tone?: SegmentTone;
}

export interface BarListProps {
	/** Einheit hinter den Werten, z. B. „ms“. */
	unit?: string;
	rows: BarListRow[];
}

const format = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });

/** Horizontale Balken je Zeile (Werte im Text lesbar, der Balken selbst ist Dekoration). */
export function BarList({ unit, rows }: BarListProps) {
	const max = Math.max(...rows.map((row) => row.value), 1);
	return (
		<figure className="barlist">
			{rows.map((row) => (
				<div key={row.label} className="barlist-row">
					<span className="barlist-label">{row.label}</span>
					<span className="barlist-track" aria-hidden="true">
						<span className={`barlist-bar segment-tone-${row.tone ?? 'primary'}`} style={{ width: `${Math.max((row.value / max) * 100, 1)}%` }} />
					</span>
					<strong className="barlist-value">
						{row.display ?? format.format(row.value)}
						{unit ? ` ${t(unit)}` : ''}
					</strong>
				</div>
			))}
		</figure>
	);
}

/** Anwendung von Kalender auf ark. Prüfstand, zählt nicht zum Aufwand. */
import { Monatskalender } from '../../calendar/ark';
import '../../calendar/ark.css';
import { KALENDER } from '../../calendar/vorgabe';
import { log } from '../../ereignis';

export function KalenderDemo() {
	return (
		<Monatskalender
			label={KALENDER.label}
			value={KALENDER.value}
			min={KALENDER.min}
			max={KALENDER.max}
			disableWeekends
			markers={KALENDER.markers}
			markerLabel={KALENDER.markerLabel}
			onChange={(iso) => log('datum', iso)}
		/>
	);
}

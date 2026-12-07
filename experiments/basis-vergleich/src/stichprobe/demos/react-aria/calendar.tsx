/** Anwendung von Kalender auf react-aria. Prüfstand, zählt nicht zum Aufwand. */
import { Monatskalender } from '../../calendar/react-aria';
import '../../calendar/react-aria.css';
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

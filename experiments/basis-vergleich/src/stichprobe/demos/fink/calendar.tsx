/** Anwendung von Kalender auf fink. Prüfstand, zählt nicht zum Aufwand. */
import { FinkCalendar } from '@fink-ui/react';
import { KALENDER } from '../../calendar/vorgabe';
import { log } from '../../ereignis';

export function KalenderDemo() {
	return (
		<FinkCalendar
			_label={KALENDER.label}
			_value={KALENDER.value}
			_min={KALENDER.min}
			_max={KALENDER.max}
			_disableWeekends
			_markers={KALENDER.markers}
			_markerLabel={KALENDER.markerLabel}
			onFinkChange={(event) => log('datum', event.detail)}
		/>
	);
}

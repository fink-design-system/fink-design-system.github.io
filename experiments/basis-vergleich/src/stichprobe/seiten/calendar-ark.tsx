import { KalenderDemo } from '../demos/ark/calendar';
import { KALENDER } from '../calendar/vorgabe';
import { arkSeite } from '../geruest-ark';

arkSeite('Monatskalender', KALENDER.label, <KalenderDemo />);

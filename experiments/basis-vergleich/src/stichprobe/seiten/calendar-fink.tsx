import { KalenderDemo } from '../demos/fink/calendar';
import { KALENDER } from '../calendar/vorgabe';
import { finkSeite } from '../geruest-fink';

finkSeite('Monatskalender', KALENDER.label, <KalenderDemo />);

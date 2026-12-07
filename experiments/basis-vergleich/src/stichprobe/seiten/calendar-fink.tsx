import { KalenderDemo } from '../demos/fink';
import { KALENDER } from '../calendar/vorgabe';
import { finkSeite } from '../geruest-fink';

finkSeite('Monatskalender', KALENDER.label, <KalenderDemo />);

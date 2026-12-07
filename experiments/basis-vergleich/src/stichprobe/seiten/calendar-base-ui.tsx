import { KalenderDemo } from '../demos/base-ui/calendar';
import { KALENDER } from '../calendar/vorgabe';
import { baseUiSeite } from '../geruest-base-ui';

baseUiSeite('Monatskalender', KALENDER.label, <KalenderDemo />);

import { KalenderDemo } from '../demos/base-ui';
import { KALENDER } from '../calendar/vorgabe';
import { baseUiSeite } from '../geruest-base-ui';

baseUiSeite('Monatskalender', KALENDER.label, <KalenderDemo />);

import { KalenderDemo } from '../demos/react-aria/calendar';
import { KALENDER } from '../calendar/vorgabe';
import { reactAriaSeite } from '../geruest-react-aria';

reactAriaSeite('Monatskalender', KALENDER.label, <KalenderDemo />);

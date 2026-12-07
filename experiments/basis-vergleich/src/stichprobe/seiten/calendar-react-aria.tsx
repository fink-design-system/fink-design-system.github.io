import { KalenderDemo } from '../demos/react-aria';
import { KALENDER } from '../calendar/vorgabe';
import { reactAriaSeite } from '../geruest-react-aria';

reactAriaSeite('Monatskalender', KALENDER.label, <KalenderDemo />);

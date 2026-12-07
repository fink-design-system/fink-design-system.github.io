import { PflichtfeldDemo } from '../demos/react-aria/input-text';
import { FELD } from '../input-text/vorgabe';
import { reactAriaSeite } from '../geruest-react-aria';

reactAriaSeite('Pflichtfeld', FELD.label, <PflichtfeldDemo />);

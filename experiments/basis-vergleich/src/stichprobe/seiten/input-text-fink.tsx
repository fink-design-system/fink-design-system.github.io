import { PflichtfeldDemo } from '../demos/fink';
import { FELD } from '../input-text/vorgabe';
import { finkSeite } from '../geruest-fink';

finkSeite('Pflichtfeld', FELD.label, <PflichtfeldDemo />);

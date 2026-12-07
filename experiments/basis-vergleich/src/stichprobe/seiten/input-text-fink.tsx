import { PflichtfeldDemo } from '../demos/fink/input-text';
import { FELD } from '../input-text/vorgabe';
import { finkSeite } from '../geruest-fink';

finkSeite('Pflichtfeld', FELD.label, <PflichtfeldDemo />);

import { PflichtfeldDemo } from '../demos/ark/input-text';
import { FELD } from '../input-text/vorgabe';
import { arkSeite } from '../geruest-ark';

arkSeite('Pflichtfeld', FELD.label, <PflichtfeldDemo />);

import { PflichtfeldDemo } from '../demos/base-ui/input-text';
import { FELD } from '../input-text/vorgabe';
import { baseUiSeite } from '../geruest-base-ui';

baseUiSeite('Pflichtfeld', FELD.label, <PflichtfeldDemo />);

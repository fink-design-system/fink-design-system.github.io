import { kolibriSeite } from './geruest';
import { PflichtfeldDemo } from './demos/input-text';
import { DialogDemo } from './demos/dialog';
import { TabsDemo } from './demos/tabs';
import { TabelleDemo } from './demos/table-stateful';
void kolibriSeite('Alle vier', '', <><PflichtfeldDemo /><DialogDemo /><TabsDemo /><TabelleDemo /></>);

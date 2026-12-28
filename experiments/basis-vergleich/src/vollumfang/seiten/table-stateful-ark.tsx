import { arkSeite } from '../../stichprobe/geruest-ark';
import { Baustein } from '../table-stateful/ark';
import { Anwendung } from './generisch';
import { pruef } from './pruef/table-stateful';

arkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

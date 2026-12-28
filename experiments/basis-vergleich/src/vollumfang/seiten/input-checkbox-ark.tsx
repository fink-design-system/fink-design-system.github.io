import { arkSeite } from '../../stichprobe/geruest-ark';
import { Baustein } from '../input-checkbox/ark';
import { Anwendung } from './generisch';
import { pruef } from './pruef/input-checkbox';

arkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

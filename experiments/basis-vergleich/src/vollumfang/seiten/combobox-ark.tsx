import { arkSeite } from '../../stichprobe/geruest-ark';
import { Baustein } from '../combobox/ark';
import { Anwendung } from './generisch';
import { pruef } from './pruef/combobox';

arkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

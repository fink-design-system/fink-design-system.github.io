import { arkSeite } from '../../stichprobe/geruest-ark';
import { Baustein } from '../tabs/ark';
import { Anwendung } from './generisch';
import { pruef } from './pruef/tabs';

arkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

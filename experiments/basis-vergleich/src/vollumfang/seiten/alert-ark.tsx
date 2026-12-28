import { arkSeite } from '../../stichprobe/geruest-ark';
import { Baustein } from '../alert/ark';
import { Anwendung } from './generisch';
import { pruef } from './pruef/alert';

arkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

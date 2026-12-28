import { arkSeite } from '../../stichprobe/geruest-ark';
import { Baustein } from '../dialog/ark';
import { Anwendung } from './generisch';
import { pruef } from './pruef/dialog';

arkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

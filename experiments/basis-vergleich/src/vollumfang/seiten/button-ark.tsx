import { arkSeite } from '../../stichprobe/geruest-ark';
import { Baustein } from '../button/ark';
import { Anwendung } from './generisch';
import { pruef } from './pruef/button';

arkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

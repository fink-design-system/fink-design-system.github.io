import { arkSeite } from '../../stichprobe/geruest-ark';
import { Baustein } from '../card/ark';
import { Anwendung } from './generisch';
import { pruef } from './pruef/card';

arkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

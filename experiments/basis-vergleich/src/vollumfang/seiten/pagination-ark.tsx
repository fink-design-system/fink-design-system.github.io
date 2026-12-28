import { arkSeite } from '../../stichprobe/geruest-ark';
import { Baustein } from '../pagination/ark';
import { Anwendung } from './generisch';
import { pruef } from './pruef/pagination';

arkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

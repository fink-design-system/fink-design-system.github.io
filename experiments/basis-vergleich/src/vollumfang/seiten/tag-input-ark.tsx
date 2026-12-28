import { arkSeite } from '../../stichprobe/geruest-ark';
import { Baustein } from '../tag-input/ark';
import { Anwendung } from './generisch';
import { pruef } from './pruef/tag-input';

arkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

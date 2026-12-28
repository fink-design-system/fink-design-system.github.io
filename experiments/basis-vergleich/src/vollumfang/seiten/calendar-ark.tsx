import { arkSeite } from '../../stichprobe/geruest-ark';
import { Baustein } from '../calendar/ark';
import { Anwendung } from './generisch';
import { pruef } from './pruef/calendar';

arkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

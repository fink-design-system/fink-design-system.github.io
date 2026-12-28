import { reactAriaSeite } from '../../stichprobe/geruest-react-aria';
import { Baustein } from '../calendar/react-aria';
import { Anwendung } from './generisch';
import { pruef } from './pruef/calendar';

reactAriaSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

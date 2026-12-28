import { reactAriaSeite } from '../../stichprobe/geruest-react-aria';
import { Baustein } from '../input-checkbox/react-aria';
import { Anwendung } from './generisch';
import { pruef } from './pruef/input-checkbox';

reactAriaSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

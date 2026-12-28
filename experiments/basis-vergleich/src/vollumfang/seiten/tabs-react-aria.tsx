import { reactAriaSeite } from '../../stichprobe/geruest-react-aria';
import { Baustein } from '../tabs/react-aria';
import { Anwendung } from './generisch';
import { pruef } from './pruef/tabs';

reactAriaSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

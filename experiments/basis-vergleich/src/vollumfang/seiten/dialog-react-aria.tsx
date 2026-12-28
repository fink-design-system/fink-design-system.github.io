import { reactAriaSeite } from '../../stichprobe/geruest-react-aria';
import { Baustein } from '../dialog/react-aria';
import { Anwendung } from './generisch';
import { pruef } from './pruef/dialog';

reactAriaSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

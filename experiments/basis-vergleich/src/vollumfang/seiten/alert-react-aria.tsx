import { reactAriaSeite } from '../../stichprobe/geruest-react-aria';
import { Baustein } from '../alert/react-aria';
import { Anwendung } from './generisch';
import { pruef } from './pruef/alert';

reactAriaSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

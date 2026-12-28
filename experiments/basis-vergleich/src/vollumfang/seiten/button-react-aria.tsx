import { reactAriaSeite } from '../../stichprobe/geruest-react-aria';
import { Baustein } from '../button/react-aria';
import { Anwendung } from './generisch';
import { pruef } from './pruef/button';

reactAriaSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

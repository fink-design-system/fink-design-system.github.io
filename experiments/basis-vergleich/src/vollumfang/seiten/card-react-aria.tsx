import { reactAriaSeite } from '../../stichprobe/geruest-react-aria';
import { Baustein } from '../card/react-aria';
import { Anwendung } from './generisch';
import { pruef } from './pruef/card';

reactAriaSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

import { reactAriaSeite } from '../../stichprobe/geruest-react-aria';
import { Baustein } from '../pagination/react-aria';
import { Anwendung } from './generisch';
import { pruef } from './pruef/pagination';

reactAriaSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

import { reactAriaSeite } from '../../stichprobe/geruest-react-aria';
import { Baustein } from '../tag-input/react-aria';
import { Anwendung } from './generisch';
import { pruef } from './pruef/tag-input';

reactAriaSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

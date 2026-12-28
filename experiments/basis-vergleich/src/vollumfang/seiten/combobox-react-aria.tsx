import { reactAriaSeite } from '../../stichprobe/geruest-react-aria';
import { Baustein } from '../combobox/react-aria';
import { Anwendung } from './generisch';
import { pruef } from './pruef/combobox';

reactAriaSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

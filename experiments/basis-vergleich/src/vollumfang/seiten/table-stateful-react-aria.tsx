import { reactAriaSeite } from '../../stichprobe/geruest-react-aria';
import { Baustein } from '../table-stateful/react-aria';
import { Anwendung } from './generisch';
import { pruef } from './pruef/table-stateful';

reactAriaSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

import { baseUiSeite } from '../../stichprobe/geruest-base-ui';
import { Baustein } from '../calendar/base-ui';
import { Anwendung } from './generisch';
import { pruef } from './pruef/calendar';

baseUiSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

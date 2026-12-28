import { baseUiSeite } from '../../stichprobe/geruest-base-ui';
import { Baustein } from '../input-checkbox/base-ui';
import { Anwendung } from './generisch';
import { pruef } from './pruef/input-checkbox';

baseUiSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

import { baseUiSeite } from '../../stichprobe/geruest-base-ui';
import { Baustein } from '../dialog/base-ui';
import { Anwendung } from './generisch';
import { pruef } from './pruef/dialog';

baseUiSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

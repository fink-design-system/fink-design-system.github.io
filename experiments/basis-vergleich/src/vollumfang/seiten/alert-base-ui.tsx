import { baseUiSeite } from '../../stichprobe/geruest-base-ui';
import { Baustein } from '../alert/base-ui';
import { Anwendung } from './generisch';
import { pruef } from './pruef/alert';

baseUiSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

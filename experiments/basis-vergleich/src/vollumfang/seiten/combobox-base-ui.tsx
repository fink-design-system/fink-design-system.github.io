import { baseUiSeite } from '../../stichprobe/geruest-base-ui';
import { Baustein } from '../combobox/base-ui';
import { Anwendung } from './generisch';
import { pruef } from './pruef/combobox';

baseUiSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

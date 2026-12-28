import { baseUiSeite } from '../../stichprobe/geruest-base-ui';
import { Baustein } from '../tabs/base-ui';
import { Anwendung } from './generisch';
import { pruef } from './pruef/tabs';

baseUiSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

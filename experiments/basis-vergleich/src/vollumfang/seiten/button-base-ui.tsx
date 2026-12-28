import { baseUiSeite } from '../../stichprobe/geruest-base-ui';
import { Baustein } from '../button/base-ui';
import { Anwendung } from './generisch';
import { pruef } from './pruef/button';

baseUiSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

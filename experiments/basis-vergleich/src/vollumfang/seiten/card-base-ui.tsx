import { baseUiSeite } from '../../stichprobe/geruest-base-ui';
import { Baustein } from '../card/base-ui';
import { Anwendung } from './generisch';
import { pruef } from './pruef/card';

baseUiSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

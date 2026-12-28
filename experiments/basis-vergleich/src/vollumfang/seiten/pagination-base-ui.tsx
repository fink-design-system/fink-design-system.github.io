import { baseUiSeite } from '../../stichprobe/geruest-base-ui';
import { Baustein } from '../pagination/base-ui';
import { Anwendung } from './generisch';
import { pruef } from './pruef/pagination';

baseUiSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

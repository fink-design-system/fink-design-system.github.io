import { baseUiSeite } from '../../stichprobe/geruest-base-ui';
import { Baustein } from '../table-stateful/base-ui';
import { Anwendung } from './generisch';
import { pruef } from './pruef/table-stateful';

baseUiSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

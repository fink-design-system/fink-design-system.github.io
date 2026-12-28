import { baseUiSeite } from '../../stichprobe/geruest-base-ui';
import { Baustein } from '../tag-input/base-ui';
import { Anwendung } from './generisch';
import { pruef } from './pruef/tag-input';

baseUiSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);

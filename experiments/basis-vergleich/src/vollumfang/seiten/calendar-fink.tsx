import { FinkCalendar } from '@fink-ui/react';
import { finkSeite } from '../../stichprobe/geruest-fink';
import { Anwendung } from './generisch';
import { pruef } from './pruef/calendar';

finkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={FinkCalendar} unterstrich />);

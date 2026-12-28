import { Hinweisblase } from '../basis/tipp-react-aria';
import { Meldung } from './react';

export const Baustein = (p: Omit<Parameters<typeof Meldung>[0], 'Tipp'>) => <Meldung {...p} Tipp={Hinweisblase} />;

import { Hinweisblase } from '../basis/tipp-react-aria';
import { Karte } from './react';

export const Baustein = (p: Omit<Parameters<typeof Karte>[0], 'Tipp'>) => <Karte {...p} Tipp={Hinweisblase} />;

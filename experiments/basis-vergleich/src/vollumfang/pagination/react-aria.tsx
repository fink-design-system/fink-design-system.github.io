import { Hinweisblase } from '../basis/tipp-react-aria';
import { Seitenblaettern } from './react';

export const Baustein = (p: Omit<Parameters<typeof Seitenblaettern>[0], 'Tipp'>) => <Seitenblaettern {...p} Tipp={Hinweisblase} />;

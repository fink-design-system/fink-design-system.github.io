import { TabsDemo } from '../demos/fink/tabs';
import { REITER } from '../tabs/vorgabe';
import { finkSeite } from '../geruest-fink';

finkSeite('Tabs', REITER.label, <TabsDemo />);

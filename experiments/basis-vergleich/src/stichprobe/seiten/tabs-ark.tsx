import { TabsDemo } from '../demos/ark/tabs';
import { REITER } from '../tabs/vorgabe';
import { arkSeite } from '../geruest-ark';

arkSeite('Tabs', REITER.label, <TabsDemo />);

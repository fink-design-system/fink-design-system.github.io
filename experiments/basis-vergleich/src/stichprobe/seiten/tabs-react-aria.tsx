import { TabsDemo } from '../demos/react-aria/tabs';
import { REITER } from '../tabs/vorgabe';
import { reactAriaSeite } from '../geruest-react-aria';

reactAriaSeite('Tabs', REITER.label, <TabsDemo />);

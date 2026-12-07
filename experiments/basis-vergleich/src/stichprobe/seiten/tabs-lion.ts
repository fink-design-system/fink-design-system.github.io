import { html } from 'lit';
import { TabsDemo } from '../demos/lion';
import { REITER } from '../tabs/vorgabe';
import { lionSeite } from '../geruest-lion';

lionSeite('Tabs', REITER.label, TabsDemo());

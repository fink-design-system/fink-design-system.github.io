import { html } from 'lit';
import { DialogDemo } from '../demos/lion/dialog';
import { lionSeite } from '../geruest-lion';

lionSeite('Modaler Dialog', 'Antrag', DialogDemo());

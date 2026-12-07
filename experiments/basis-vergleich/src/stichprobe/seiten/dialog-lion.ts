import { html } from 'lit';
import { DialogDemo } from '../demos/lion';
import { lionSeite } from '../geruest-lion';

lionSeite('Modaler Dialog', 'Antrag', DialogDemo());

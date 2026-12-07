import { html } from 'lit';
import { PflichtfeldDemo } from '../demos/lion';
import { FELD } from '../input-text/vorgabe';
import { lionSeite } from '../geruest-lion';

lionSeite('Pflichtfeld', FELD.label, PflichtfeldDemo());

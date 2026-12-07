import { html } from 'lit';
import { PflichtfeldDemo } from '../demos/lion/input-text';
import { FELD } from '../input-text/vorgabe';
import { lionSeite } from '../geruest-lion';

lionSeite('Pflichtfeld', FELD.label, PflichtfeldDemo());

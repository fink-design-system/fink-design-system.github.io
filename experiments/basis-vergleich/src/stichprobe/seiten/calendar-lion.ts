import { html } from 'lit';
import { KalenderDemo } from '../demos/lion/calendar';
import { KALENDER } from '../calendar/vorgabe';
import { lionSeite } from '../geruest-lion';

lionSeite('Monatskalender', KALENDER.label, KalenderDemo());

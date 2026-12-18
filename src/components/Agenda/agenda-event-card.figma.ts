// url=<PRIMEONE>?node-id=17343-52774
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Agenda/index.ts
// component=PrimeOneAgenda
import figma from 'figma'

const example = figma.code`<!-- Event card in the agenda list -->
<prime-one-agenda [events]="events" view="agenda" [(date)]="date" (eventClick)="openEvent($event)" />`
const imports = ["import { PrimeOneAgenda } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'agenda-event-card',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=17343-53178
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Agenda/index.ts
// component=PrimeOneAgenda
import figma from 'figma'

const example = figma.code`<prime-one-agenda [events]="events" [(view)]="view" [(date)]="date" (eventClick)="openEvent($event)" />`
const imports = ["import { PrimeOneAgenda } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'agenda-cell',
  metadata: { nestable: true },
}

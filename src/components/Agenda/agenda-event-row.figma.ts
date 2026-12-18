// url=<PRIMEONE>?node-id=17343-53101
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Agenda/index.ts
// component=PrimeOneAgenda
import figma from 'figma'

const instance = figma.selectedInstance
const view = instance.getEnum('View', { Day: 'day', 'Day List': 'agenda', Week: 'week' })
const example = figma.code`<prime-one-agenda [events]="events" view="${view}" [(date)]="date" (eventClick)="openEvent($event)" />`
const imports = ["import { PrimeOneAgenda } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'agenda-event-row',
  metadata: { nestable: true },
}

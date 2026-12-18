// url=<PRIMEONE>?node-id=17343-53084
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Agenda/index.ts
// component=PrimeOneAgenda
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<prime-one-agenda [events]="events" view="${is(instance, 'Type', 'Day') ? 'day' : 'week'}" [(date)]="date" (eventClick)="openEvent($event)" />`
const imports = ["import { PrimeOneAgenda } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'agenda-row',
  metadata: { nestable: true },
}

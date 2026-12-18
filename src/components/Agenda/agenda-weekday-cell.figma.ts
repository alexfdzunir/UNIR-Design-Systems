// url=<PRIMEONE>?node-id=17343-52991
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Agenda/index.ts
// component=PrimeOneAgenda
import figma from 'figma'

const example = figma.code`<prime-one-agenda [events]="events" view="month" [(date)]="date" locale="es-ES" />`
const imports = ["import { PrimeOneAgenda } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'agenda-weekday-cell',
  metadata: { nestable: true },
}

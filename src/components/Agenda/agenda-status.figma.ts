// url=<PRIMEONE>?node-id=18319-139339
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Agenda/index.ts
// component=PrimeOneAgenda
import figma from 'figma'

const example = figma.code`<!-- Event status bar -->
<prime-one-agenda [events]="events" [(view)]="view" [(date)]="date" />`
const imports = ["import { PrimeOneAgenda } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'agenda-status',
  metadata: { nestable: true },
}

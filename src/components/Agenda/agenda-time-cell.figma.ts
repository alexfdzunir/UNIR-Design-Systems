// url=<PRIMEONE>?node-id=17343-54075
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Agenda/index.ts
// component=PrimeOneAgenda
import figma from 'figma'

const example = figma.code`<!-- Hour column: from startHour to endHour -->
<prime-one-agenda [events]="events" [(view)]="view" [(date)]="date" [startHour]="7" [endHour]="22" />`
const imports = ["import { PrimeOneAgenda } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'agenda-time-cell',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=17343-53056
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Agenda/index.ts
// component=PrimeOneAgenda
import figma from 'figma'
import { is } from '../../figma/helpers'

const example = figma.code`<!-- Day header: the selected day is [(date)] -->
<prime-one-agenda [events]="events" [(view)]="view" [(date)]="date" />`
const imports = ["import { PrimeOneAgenda } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'agenda-date-cell',
  metadata: { nestable: true },
}

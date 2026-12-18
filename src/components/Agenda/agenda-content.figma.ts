// url=<PRIMEONE>?node-id=17343-52499
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Agenda/index.ts
// component=PrimeOneAgenda
import figma from 'figma'
import { prop } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- Event ${String(prop(instance, 'Type') ?? 'title')}: AgendaEvent { title, subtitle, start, end } -->
<prime-one-agenda [events]="events" [(view)]="view" [(date)]="date" />`
const imports = ["import { PrimeOneAgenda } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'agenda-content',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=17343-52490
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Agenda/index.ts
// component=PrimeOneAgenda
import figma from 'figma'
import { prop } from '../../figma/helpers'

const instance = figma.selectedInstance
const color = String(prop(instance, 'Color') ?? 'green')
const example = figma.code`<!-- Event colour: AgendaEvent.color = '${color}' -->
<prime-one-agenda [events]="events" [(view)]="view" [(date)]="date" />`
const imports = ["import { PrimeOneAgenda } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'agenda-indicator',
  metadata: { nestable: true },
}

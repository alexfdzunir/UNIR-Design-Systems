// url=<PRIMEONE>?node-id=440-26226
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Timeline/index.ts
// component=Timeline
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<p-timeline [value]="events"${is(instance, 'Align', 'Right') ? ' align="right"' : ''}>
  <ng-template #content let-event>{{ event.status }}</ng-template>
</p-timeline>`
const imports = ["import { Timeline } from 'primeng/timeline';"]

export default {
  example,
  imports,
  id: 'timeline-content',
  metadata: { nestable: true },
}

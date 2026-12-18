// url=<PRIMEONE>?node-id=439-28795
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Timeline/index.ts
// component=Timeline
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const horizontal = is(instance, 'Direction', 'Horizontal')
const opposite = instance.getBoolean('Show Left Content')
const example = figma.code`<p-timeline [value]="events"${horizontal ? ' layout="horizontal"' : ''}>${opposite ? `
  <ng-template #opposite let-event>{{ event.date }}</ng-template>` : ''}
  <ng-template #content let-event>{{ event.status }}</ng-template>
</p-timeline>`
const imports = ["import { Timeline } from 'primeng/timeline';"]

export default {
  example,
  imports,
  id: 'timeline-event',
  metadata: { nestable: true },
}

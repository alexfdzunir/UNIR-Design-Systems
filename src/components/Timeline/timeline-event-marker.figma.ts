// url=<PRIMEONE>?node-id=440-26040
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Timeline/index.ts
// component=Timeline
import figma from 'figma'
import { swapIcon, is } from '../../figma/helpers'

const instance = figma.selectedInstance
const icon = is(instance, 'Type', 'Icon') ? swapIcon(instance, 'Icon') : undefined
const example = icon
  ? figma.code`<p-timeline [value]="events">
  <ng-template #marker let-event>
    <i class="${icon}"></i>
  </ng-template>
  <ng-template #content let-event>{{ event.status }}</ng-template>
</p-timeline>`
  : figma.code`<p-timeline [value]="events">
  <ng-template #content let-event>{{ event.status }}</ng-template>
</p-timeline>`
const imports = ["import { Timeline } from 'primeng/timeline';"]

export default {
  example,
  imports,
  id: 'timeline-event-marker',
  metadata: { nestable: true },
}

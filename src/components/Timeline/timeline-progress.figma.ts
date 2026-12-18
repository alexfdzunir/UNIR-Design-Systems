// url=<PRIMEONE>?node-id=16727-34245
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Timeline/index.ts
// component=Timeline
import figma from 'figma'

const example = figma.code`<!-- Progress: completed events are drawn with the primary marker -->
<p-timeline [value]="events" layout="horizontal">
  <ng-template #content let-event>{{ event.status }}</ng-template>
</p-timeline>`
const imports = ["import { Timeline } from 'primeng/timeline';"]

export default {
  example,
  imports,
  id: 'timeline-progress',
  metadata: { nestable: true },
}

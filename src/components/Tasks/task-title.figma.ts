// url=<PRIMEONE>?node-id=19102-40104
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Tasks/index.ts
// component=PrimeOneTaskCard
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- Task title: task.title${is(instance, 'Style', 'Muted') ? ', muted when task.completed' : ''} -->
<prime-one-task-card [task]="task" />`
const imports = ["import { PrimeOneTaskCard } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'task-title',
  metadata: { nestable: true },
}

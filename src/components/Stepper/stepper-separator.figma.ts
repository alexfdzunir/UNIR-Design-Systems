// url=<PRIMEONE>?node-id=6978-4587
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Stepper/index.ts
// component=Stepper
import figma from 'figma'

const example = figma.code`<!-- Separator: drawn by p-step between steps -->
<p-step-list>
  <p-step [value]="1">Step 1</p-step>
  <p-step [value]="2">Step 2</p-step>
</p-step-list>`
const imports = ["import { Stepper, StepList, Step } from 'primeng/stepper';"]

export default {
  example,
  imports,
  id: 'stepper-separator',
  metadata: { nestable: true },
}

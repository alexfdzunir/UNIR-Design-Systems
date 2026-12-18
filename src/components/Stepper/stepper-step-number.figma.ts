// url=<PRIMEONE>?node-id=6978-4594
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Stepper/index.ts
// component=Stepper
import figma from 'figma'
import { is, flag } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- Number badge of p-step: active when its value is the stepper value -->
<p-step [value]="1"${flag('disabled', is(instance, 'Disabled'))}>Step 1</p-step>`
const imports = ["import { Step } from 'primeng/stepper';"]

export default {
  example,
  imports,
  id: 'stepper-step-number',
  metadata: { nestable: true },
}

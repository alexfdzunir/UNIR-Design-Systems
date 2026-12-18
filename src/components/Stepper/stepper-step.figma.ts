// url=<PRIMEONE>?node-id=6978-74015
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Stepper/index.ts
// component=Stepper
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const vertical = is(instance, 'Orientation', 'Vertical')
const example = vertical
  ? figma.code`<p-step-item [value]="1">
  <p-step>Step 1</p-step>
  <p-step-panel>
    <ng-template #content let-activateCallback="activateCallback">
      <p>Contenido</p>
    </ng-template>
  </p-step-panel>
</p-step-item>`
  : figma.code`<p-step [value]="1">Step 1</p-step>`
const imports = [vertical ? "import { StepItem, Step, StepPanel } from 'primeng/stepper';" : "import { Step } from 'primeng/stepper';"]

export default {
  example,
  imports,
  id: 'stepper-step',
  metadata: { nestable: true },
}

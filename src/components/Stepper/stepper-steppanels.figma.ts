// url=<PRIMEONE>?node-id=6978-73448
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Stepper/index.ts
// component=Stepper
import figma from 'figma'

const example = figma.code`<p-step-panels>
  <p-step-panel [value]="1">
    <ng-template #content let-activateCallback="activateCallback">
      <p>Contenido</p>
    </ng-template>
  </p-step-panel>
</p-step-panels>`
const imports = ["import { StepPanels, StepPanel } from 'primeng/stepper';"]

export default {
  example,
  imports,
  id: 'stepper-steppanels',
  metadata: { nestable: true },
}

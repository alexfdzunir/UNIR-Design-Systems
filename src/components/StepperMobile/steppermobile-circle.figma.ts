// url=<PRIMEONE>?node-id=12710-8245
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/StepperMobile/index.ts
// component=PrimeOneStepperMobile
import figma from 'figma'

const example = figma.code`<!-- Progress ring: activeStep + 1 of steps.length -->
<prime-one-stepper-mobile [steps]="steps" [activeStep]="0" />`
const imports = ["import { PrimeOneStepperMobile } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'steppermobile-circle',
  metadata: { nestable: true },
}

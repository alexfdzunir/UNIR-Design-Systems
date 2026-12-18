// url=<PRIMEONE>?node-id=12710-8903
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/StepperMobile/index.ts
// component=PrimeOneStepperMobile
import figma from 'figma'

const example = figma.code`<prime-one-stepper-mobile [steps]="steps" [activeStep]="0" />`
const imports = ["import { PrimeOneStepperMobile } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'steppermobile-row',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=12704-25997
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/StepperMobile/index.ts
// component=PrimeOneStepperMobile
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- ${is(instance, 'Type', 'Description') ? 'description' : 'title'} of the active step: steps: StepperMobileStep[] = [{ title, description }] -->
<prime-one-stepper-mobile [steps]="steps" [activeStep]="0" />`
const imports = ["import { PrimeOneStepperMobile } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'steppermobile-content',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=290-10742
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Rating/index.ts
// component=Rating
import figma from 'figma'
import { is, flag } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- Star: ${is(instance, 'Select') ? 'selected' : 'empty'} -->
<p-rating [(ngModel)]="value"${flag('readonly', is(instance, 'Read Only'))} />`
const imports = ["import { Rating } from 'primeng/rating';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'rating-icon',
  metadata: { nestable: true },
}

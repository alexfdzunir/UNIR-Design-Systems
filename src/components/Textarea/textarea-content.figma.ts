// url=<PRIMEONE>?node-id=6831-15764
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Textarea/index.ts
// component=Textarea
import figma from 'figma'
import { prop, attr } from '../../figma/helpers'
import { sizeOf } from '../../figma/templates/field'

const instance = figma.selectedInstance
const size = sizeOf(prop(instance, 'Size'))
const example = figma.code`<textarea pTextarea [(ngModel)]="value" rows="5" cols="30"${attr('placeholder', instance.getString('Placeholder'))}${attr('pSize', size)}></textarea>`
const imports = ["import { Textarea } from 'primeng/textarea';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'textarea-content',
  metadata: { nestable: true },
}

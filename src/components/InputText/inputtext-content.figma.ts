// url=<PRIMEONE>?node-id=1809-36836
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/InputText/index.ts
// component=InputText
import figma from 'figma'
import { text, prop, attr } from '../../figma/helpers'
import { sizeOf } from '../../figma/templates/field'

const instance = figma.selectedInstance
const size = sizeOf(prop(instance, 'Size'))
const example = figma.code`<input pInputText type="text" [(ngModel)]="value"${attr('placeholder', instance.getString('Placeholder'))}${attr('pSize', size)} />`
const imports = ["import { InputText } from 'primeng/inputtext';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'inputtext-content',
  metadata: { nestable: true },
}

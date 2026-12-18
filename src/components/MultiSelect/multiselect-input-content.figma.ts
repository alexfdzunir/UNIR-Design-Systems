// url=<PRIMEONE>?node-id=6220-13834
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/MultiSelect/index.ts
// component=MultiSelect
import figma from 'figma'
import { prop, is, attr } from '../../figma/helpers'
import { sizeOf } from '../../figma/templates/field'

const instance = figma.selectedInstance
const size = sizeOf(prop(instance, 'Size'))
const example = figma.code`<p-multiselect [options]="options" [(ngModel)]="selected" optionLabel="name"${attr('placeholder', instance.getString('Placeholder'))}${attr('display', is(instance, 'Text Config', 'Chips') ? 'chip' : undefined)}${attr('size', size)} />`
const imports = ["import { MultiSelect } from 'primeng/multiselect';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'multiselect-input-content',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=6127-58974
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/CascadeSelect/index.ts
// component=CascadeSelect
import figma from 'figma'
import { prop, attr } from '../../figma/helpers'
import { sizeOf } from '../../figma/templates/field'

const instance = figma.selectedInstance
const size = sizeOf(prop(instance, 'Size'))
const example = figma.code`<p-cascadeselect [(ngModel)]="selected" [options]="countries" optionLabel="name" optionGroupLabel="name" [optionGroupChildren]="['states', 'cities']"${attr('placeholder', instance.getString('Placeholder'))}${attr('size', size)} />`
const imports = ["import { CascadeSelect } from 'primeng/cascadeselect';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'cascadeselect-input-content',
  metadata: { nestable: true },
}

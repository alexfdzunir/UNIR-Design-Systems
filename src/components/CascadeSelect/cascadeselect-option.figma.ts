// url=<PRIMEONE>?node-id=6148-9976
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/CascadeSelect/index.ts
// component=CascadeSelect
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- Option: ${is(instance, 'Group') ? 'a group, opens its optionGroupChildren' : 'a leaf of [options]'} -->
<p-cascadeselect [(ngModel)]="selected" [options]="countries" optionLabel="name" optionGroupLabel="name" [optionGroupChildren]="['states', 'cities']" />`
const imports = ["import { CascadeSelect } from 'primeng/cascadeselect';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'cascadeselect-option',
  metadata: { nestable: true },
}

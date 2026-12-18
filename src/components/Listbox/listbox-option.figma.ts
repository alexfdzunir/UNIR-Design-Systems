// url=<PRIMEONE>?node-id=6211-7377
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Listbox/index.ts
// component=Listbox
import figma from 'figma'
import { is, flag } from '../../figma/helpers'

const instance = figma.selectedInstance
const group = is(instance, 'Group')
const check = instance.getBoolean('Check')
const example = figma.code`<!-- Option: one entry of [options] -->
<p-listbox [options]="${group ? 'groupedOptions' : 'options'}" optionLabel="name" [(ngModel)]="selected"${group ? ' [group]="true"' : ''}${flag('multiple', check)}${flag('checkbox', check)} />`
const imports = ["import { Listbox } from 'primeng/listbox';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'listbox-option',
  metadata: { nestable: true },
}

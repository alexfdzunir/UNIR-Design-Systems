// url=<PRIMEONE>?node-id=6047-9394
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/AutoComplete/index.ts
// component=AutoComplete
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const group = is(instance, 'Group')
const example = figma.code`<!-- Option: one entry of [suggestions]${group ? ' grouped by optionGroupLabel' : ''} -->
<p-autocomplete [(ngModel)]="selected" [suggestions]="${group ? 'groupedItems' : 'items'}" (completeMethod)="search($event)" optionLabel="label"${group ? ' [group]="true" optionGroupLabel="label" optionGroupChildren="items"' : ''} />`
const imports = ["import { AutoComplete } from 'primeng/autocomplete';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'autocomplete-option',
  metadata: { nestable: true },
}

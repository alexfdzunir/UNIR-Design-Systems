// url=<PRIMEONE>?node-id=6681-8755
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/AutoComplete/index.ts
// component=AutoComplete
import figma from 'figma'
import { is, attr, flag } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<p-autocomplete [(ngModel)]="selected" [suggestions]="items" (completeMethod)="search($event)"${attr('placeholder', instance.getString('Placeholder'))}${flag('multiple', is(instance, 'Text Config', 'Chips'))} />`
const imports = ["import { AutoComplete } from 'primeng/autocomplete';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'autocomplete-input-content',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=6047-10549
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/AutoComplete/index.ts
// component=AutoComplete
import figma from 'figma'

const example = figma.code`<p-autocomplete [(ngModel)]="selected" [suggestions]="items" (completeMethod)="search($event)" dropdown />`
const imports = ["import { AutoComplete } from 'primeng/autocomplete';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'autocomplete-dropdown',
  metadata: { nestable: true },
}

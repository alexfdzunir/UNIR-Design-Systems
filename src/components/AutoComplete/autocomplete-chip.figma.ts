// url=<PRIMEONE>?node-id=7105-41860
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/AutoComplete/index.ts
// component=AutoComplete
import figma from 'figma'

const example = figma.code`<!-- Chip: each selected value when multiple -->
<p-autocomplete [(ngModel)]="selected" [suggestions]="items" (completeMethod)="search($event)" multiple />`
const imports = ["import { AutoComplete } from 'primeng/autocomplete';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'autocomplete-chip',
  metadata: { nestable: true },
}

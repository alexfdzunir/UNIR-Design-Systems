// url=<PRIMEONE>?node-id=12407-20189
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/DatePicker/index.ts
// component=DatePicker
import figma from 'figma'

const instance = figma.selectedInstance
const example = figma.code`<!-- ${instance.getEnum('Month / Year', { Month: 'Month', Year: 'Year' })} selector of the header: opens the ${instance.getEnum('Month / Year', { Month: 'month', Year: 'year' })} view -->
<p-datepicker [(ngModel)]="date" [inline]="true" />`
const imports = ["import { DatePicker } from 'primeng/datepicker';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'datepicker-select',
  metadata: { nestable: true },
}

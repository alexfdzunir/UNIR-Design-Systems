// url=<PRIMEONE>?node-id=12407-20131
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/DatePicker/index.ts
// component=DatePicker
import figma from 'figma'
import { attr } from '../../figma/helpers'

const instance = figma.selectedInstance
const view = instance.getEnum('Type', { Day: undefined, Month: 'month', Year: 'year' })
const example = figma.code`<!-- Cell of the ${view ?? 'day'} grid -->
<p-datepicker [(ngModel)]="date" [inline]="true"${attr('view', view)} />`
const imports = ["import { DatePicker } from 'primeng/datepicker';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'datepicker-cell',
  metadata: { nestable: true },
}

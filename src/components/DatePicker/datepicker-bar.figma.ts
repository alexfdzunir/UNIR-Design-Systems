// url=<PRIMEONE>?node-id=12407-20166
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/DatePicker/index.ts
// component=DatePicker
import figma from 'figma'
import { is, attr } from '../../figma/helpers'

const instance = figma.selectedInstance
const time = is(instance, 'Type', 'Time Picker')
const example = figma.code`<p-datepicker [(ngModel)]="date" [inline]="true"${time ? ` [showTime]="true"${attr('hourFormat', instance.getBoolean('Show AM/PM') ? '12' : undefined)}` : ' [showButtonBar]="true"'} />`
const imports = ["import { DatePicker } from 'primeng/datepicker';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'datepicker-bar',
  metadata: { nestable: true },
}

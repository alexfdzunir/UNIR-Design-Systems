// url=<PRIMEONE>?node-id=390-18663
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/DataTable/index.ts
// component=Table
import figma from 'figma'
import { is, flag } from '../../figma/helpers'

const instance = figma.selectedInstance
const check = instance.getBoolean('Checkbox')
const example = figma.code`<p-table [value]="rows" dataKey="id"${check ? ' [(selection)]="selected"' : ''}${flag('stripedRows', is(instance, 'Striped'))} [rowHover]="true">
  <ng-template #body let-row>
    <tr>${check ? '\n      <td><p-tableCheckbox [value]="row" /></td>' : ''}
      <td>{{ row.value }}</td>
    </tr>
  </ng-template>
</p-table>`
const imports = ["import { TableModule } from 'primeng/table';"]

export default {
  example,
  imports,
  id: 'datatable-row',
  metadata: { nestable: true },
}

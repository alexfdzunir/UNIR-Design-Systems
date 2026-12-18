// url=<PRIMEONE>?node-id=7215-12137
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/DataTable/index.ts
// component=Table
import figma from 'figma'
import { text } from '../../figma/helpers'

const example = figma.code`<p-table [value]="rows" dataKey="id">
  <ng-template #body let-row let-expanded="expanded">
    <tr>
      <td><p-button type="button" pRowToggler [row]="row" text rounded severity="secondary" [icon]="expanded ? 'ph ph-caret-down' : 'ph ph-caret-right'" /></td>
    </tr>
  </ng-template>
</p-table>`
const imports = ["import { TableModule } from 'primeng/table';", "import { Button } from 'primeng/button';"]

export default {
  example,
  imports,
  id: 'datatable-row-toggle-button',
  metadata: { nestable: true },
}

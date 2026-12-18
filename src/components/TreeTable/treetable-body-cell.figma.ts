// url=<PRIMEONE>?node-id=6515-18996
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/TreeTable/index.ts
// component=TreeTable
import figma from 'figma'
import { is, flag } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<p-treetable [value]="files" [columns]="cols"${flag('showGridlines', is(instance, 'Grid Lines'))}>
  <ng-template #body let-rowNode let-rowData="rowData" let-columns="columns">
    <tr [ttRow]="rowNode">
      @for (col of columns; track col.field) {
        <td>{{ rowData[col.field] }}</td>
      }
    </tr>
  </ng-template>
</p-treetable>`
const imports = ["import { TreeTableModule } from 'primeng/treetable';"]

export default {
  example,
  imports,
  id: 'treetable-body-cell',
  metadata: { nestable: true },
}

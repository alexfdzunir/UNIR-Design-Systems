// url=<PRIMEONE>?node-id=6515-19143
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/TreeTable/index.ts
// component=TreeTable
import figma from 'figma'

const example = figma.code`<ng-template #body let-rowNode let-rowData="rowData" let-columns="columns">
  <tr [ttRow]="rowNode">
    @for (col of columns; track col.field) {
      <td>{{ rowData[col.field] }}</td>
    }
  </tr>
</ng-template>`
const imports = ["import { TreeTableModule } from 'primeng/treetable';"]

export default {
  example,
  imports,
  id: 'treetable-row',
  metadata: { nestable: true },
}

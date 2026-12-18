// url=<PRIMEONE>?node-id=6515-19009
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/TreeTable/index.ts
// component=TreeTable
import figma from 'figma'
import { is, flag } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<p-treetable [value]="files" [columns]="cols"${flag('showGridlines', is(instance, 'Grid Lines'))}>
  <ng-template #footer let-columns>
    <tr>
      @for (col of columns; track col.field) {
        <td>{{ col.footer }}</td>
      }
    </tr>
  </ng-template>
</p-treetable>`
const imports = ["import { TreeTableModule } from 'primeng/treetable';"]

export default {
  example,
  imports,
  id: 'treetable-footer-cell',
  metadata: { nestable: true },
}

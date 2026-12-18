// url=<PRIMEONE>?node-id=375-25354
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/DataTable/index.ts
// component=Table
import figma from 'figma'
import { prop, is, attr, flag } from '../../figma/helpers'
import { sizeOf } from '../../figma/templates/field'

const instance = figma.selectedInstance
const size = sizeOf(prop(instance, 'Size'))
const example = figma.code`<p-table [value]="rows"${attr('size', size)}${flag('showGridlines', is(instance, 'Grid Lines'))}>
  <ng-template #body let-row>
    <tr>
      <td>{{ row.value }}</td>
    </tr>
  </ng-template>
</p-table>`
const imports = ["import { TableModule } from 'primeng/table';"]

export default {
  example,
  imports,
  id: 'datatable-body-cell',
  metadata: { nestable: true },
}

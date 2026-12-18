// url=<PRIMEONE>?node-id=4295-53254
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/DataTable/index.ts
// component=Table
import figma from 'figma'
import { prop } from '../../figma/helpers'

const instance = figma.selectedInstance
const type = String(prop(instance, 'Type') ?? 'Text')
const example = figma.code`<!-- Cell content (${type}) inside the #body template -->
<ng-template #body let-row>
  <tr>
    <td>{{ row.${type === 'Title + Text' ? 'title' : 'value'} }}</td>
  </tr>
</ng-template>`
const imports = ["import { TableModule } from 'primeng/table';"]

export default {
  example,
  imports,
  id: 'datatable-content',
  metadata: { nestable: true },
}

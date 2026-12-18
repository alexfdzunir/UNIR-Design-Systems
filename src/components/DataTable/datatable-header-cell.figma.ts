// url=<PRIMEONE>?node-id=375-25365
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/DataTable/index.ts
// component=Table
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const header = instance.getString('Header')
const sortable = is(instance, 'Sortable')
const example = figma.code`<ng-template #header>
  <tr>
    ${sortable ? `<th pSortableColumn="field">${header} <p-sortIcon field="field" /></th>` : `<th>${header}</th>`}
  </tr>
</ng-template>`
const imports = ["import { TableModule } from 'primeng/table';"]

export default {
  example,
  imports,
  id: 'datatable-header-cell',
  metadata: { nestable: true },
}

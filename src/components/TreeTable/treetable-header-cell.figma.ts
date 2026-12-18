// url=<PRIMEONE>?node-id=6515-19022
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/TreeTable/index.ts
// component=TreeTable
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const header = instance.getString('Header')
const sortable = is(instance, 'Sortable')
const example = figma.code`<ng-template #header>
  <tr>
    ${sortable ? `<th ttSortableColumn="field">${header} <p-treetable-sort-icon field="field" /></th>` : `<th>${header}</th>`}
  </tr>
</ng-template>`
const imports = ["import { TreeTableModule } from 'primeng/treetable';"]

export default {
  example,
  imports,
  id: 'treetable-header-cell',
  metadata: { nestable: true },
}

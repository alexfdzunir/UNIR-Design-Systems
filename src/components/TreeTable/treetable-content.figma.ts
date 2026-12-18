// url=<PRIMEONE>?node-id=6515-18982
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/TreeTable/index.ts
// component=TreeTable
import figma from 'figma'

const instance = figma.selectedInstance
const toggle = instance.getBoolean('Show Toggle Button')
const example = figma.code`<td>${toggle ? `
  <p-treetable-toggler [rowNode]="rowNode" />` : ''}
  {{ rowData[col.field] }}
</td>`
const imports = ["import { TreeTableModule } from 'primeng/treetable';"]

export default {
  example,
  imports,
  id: 'treetable-content',
  metadata: { nestable: true },
}

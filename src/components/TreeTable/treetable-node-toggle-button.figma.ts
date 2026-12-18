// url=<PRIMEONE>?node-id=6522-7712
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/TreeTable/index.ts
// component=TreeTable
import figma from 'figma'

const example = figma.code`<p-treetable-toggler [rowNode]="rowNode" />`
const imports = ["import { TreeTableModule } from 'primeng/treetable';"]

export default {
  example,
  imports,
  id: 'treetable-node-toggle-button',
  metadata: { nestable: true },
}

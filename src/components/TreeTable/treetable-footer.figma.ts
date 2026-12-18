// url=<PRIMEONE>?node-id=6515-19183
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/TreeTable/index.ts
// component=TreeTable
import figma from 'figma'

const instance = figma.selectedInstance
const example = figma.code`<p-treetable [value]="files" [columns]="cols">
  <ng-template #summary>${instance.getString('Text')}</ng-template>
</p-treetable>`
const imports = ["import { TreeTableModule } from 'primeng/treetable';"]

export default {
  example,
  imports,
  id: 'treetable-footer',
  metadata: { nestable: true },
}

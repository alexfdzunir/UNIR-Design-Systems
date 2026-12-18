// url=<PRIMEONE>?node-id=6479-9104
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/DataTable/index.ts
// component=Table
import figma from 'figma'

const instance = figma.selectedInstance
const example = figma.code`<p-table [value]="rows">
  <ng-template #summary>${instance.getString('Text')}</ng-template>
</p-table>`
const imports = ["import { TableModule } from 'primeng/table';"]

export default {
  example,
  imports,
  id: 'datatable-footer',
  metadata: { nestable: true },
}

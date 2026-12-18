// url=<PRIMEONE>?node-id=6479-7975
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/DataTable/index.ts
// component=Table
import figma from 'figma'

const instance = figma.selectedInstance
const example = figma.code`<p-table [value]="rows">
  <ng-template #caption>${instance.getString('Text')}</ng-template>
</p-table>`
const imports = ["import { TableModule } from 'primeng/table';"]

export default {
  example,
  imports,
  id: 'datatable-header',
  metadata: { nestable: true },
}

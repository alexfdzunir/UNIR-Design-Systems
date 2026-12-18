// url=<PRIMEONE>?node-id=397-19955
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/DataView/index.ts
// component=DataView
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const grid = is(instance, 'Layout', 'Grid')
const example = figma.code`<p-dataview [value]="products" layout="${grid ? 'grid' : 'list'}">
  <ng-template #${grid ? 'grid' : 'list'} let-items>
    @for (item of items; track item.id) {
      <div>{{ item.name }} · {{ item.price }}</div>
    }
  </ng-template>
</p-dataview>`
const imports = ["import { DataView } from 'primeng/dataview';"]

export default {
  example,
  imports,
  id: 'dataview-content-item',
  metadata: { nestable: true },
}

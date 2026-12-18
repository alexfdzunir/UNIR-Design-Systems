// url=<PRIMEONE>?node-id=13918-120504
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/DataTable/index.ts
// component=Table
import figma from 'figma'
import { text, prop } from '../../figma/helpers'

const instance = figma.selectedInstance
const actions = [['Clear filters', 'Limpiar filtros', 'ph ph-funnel-x'], ['Restore', 'Restaurar', 'ph ph-arrow-counter-clockwise'], ['Add row', 'Añadir fila', 'ph ph-plus'], ['Export', 'Exportar', 'ph ph-export']]
  .filter(([name]) => prop(instance, name) === true)
  .map(([, label, icon]) => `    <p-button label="${label}" icon="${icon}" severity="secondary" text />`)
  .join('\n')
const example = figma.code`<p-toolbar>
  <ng-template #end>
${actions}
  </ng-template>
</p-toolbar>`
const imports = ["import { Toolbar } from 'primeng/toolbar';", "import { Button } from 'primeng/button';"]

export default {
  example,
  imports,
  id: 'datatable-toolbar',
  metadata: { nestable: true },
}

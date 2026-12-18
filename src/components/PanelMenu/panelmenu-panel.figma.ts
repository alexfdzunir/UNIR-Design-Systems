// url=<PRIMEONE>?node-id=6604-4810
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/PanelMenu/index.ts
// component=PanelMenu
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- Panel: { label: 'Panel', ${is(instance, 'Expand') ? 'expanded: true, ' : ''}items: [...] } -->
<p-panelmenu [model]="items" />`
const imports = ["import { PanelMenu } from 'primeng/panelmenu';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'panelmenu-panel',
  metadata: { nestable: true },
}

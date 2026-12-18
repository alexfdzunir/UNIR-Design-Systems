// url=<PRIMEONE>?node-id=14482-47833
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Menubar/index.ts
// component=Menubar
import figma from 'figma'

const example = figma.code`<!-- Item label: MenuItem.label -->
<p-menubar [model]="items" />`
const imports = ["import { Menubar } from 'primeng/menubar';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'menubar-menuitem-text',
  metadata: { nestable: true },
}

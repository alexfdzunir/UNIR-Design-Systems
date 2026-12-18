// url=<PRIMEONE>?node-id=6598-27027
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Menubar/index.ts
// component=Menubar
import figma from 'figma'

const example = figma.code`<!-- items: MenuItem[] = [{ label: 'Menu', items: [..., { separator: true }, ...] }] -->
<p-menubar [model]="items" />`
const imports = ["import { Menubar } from 'primeng/menubar';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'menubar-separator',
  metadata: { nestable: true },
}

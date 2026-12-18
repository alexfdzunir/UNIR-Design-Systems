// url=<PRIMEONE>?node-id=4055-47698
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Menu/index.ts
// component=Menu
import figma from 'figma'

const example = figma.code`<!-- items: MenuItem[] = [..., { separator: true }, ...] -->
<p-menu [model]="items" />`
const imports = ["import { Menu } from 'primeng/menu';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'menu-separator',
  metadata: { nestable: true },
}

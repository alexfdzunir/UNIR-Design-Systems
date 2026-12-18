// url=<PRIMEONE>?node-id=14473-96714
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Menubar/index.ts
// component=Menubar
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- ${is(instance, 'Menu', '2 Levels') ? 'Items with a submenu: items: [{ label, items: [...] }]' : 'Items: [{ label }]'} -->
<p-menubar [model]="items" />`
const imports = ["import { Menubar } from 'primeng/menubar';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'menubar-menu',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=6577-33999
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Menu/index.ts
// component=Menu
import figma from 'figma'
import { jsText } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- items: MenuItem[] = [{ label: '${jsText(instance.getString('Submenu Label'))}', items: [...] }] -->
<p-menu [model]="items" />`
const imports = ["import { Menu } from 'primeng/menu';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'menu-submenu-label',
  metadata: { nestable: true },
}

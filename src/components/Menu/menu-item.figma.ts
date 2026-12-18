// url=<PRIMEONE>?node-id=452-28350
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Menu/index.ts
// component=Menu
import figma from 'figma'
import { swapIcon, jsText } from '../../figma/helpers'

const instance = figma.selectedInstance
const icon = instance.getBoolean('Show left Icon') ? swapIcon(instance, 'Left icon') : undefined
const example = figma.code`<!-- items: MenuItem[] = [{ label: '${jsText(instance.getString('Text'))}'${icon ? `, icon: '${icon}'` : ''} }] -->
<p-menu [model]="items" />`
const imports = ["import { Menu } from 'primeng/menu';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'menu-item',
  metadata: { nestable: true },
}

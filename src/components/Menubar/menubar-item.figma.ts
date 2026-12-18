// url=<PRIMEONE>?node-id=6598-26476
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Menubar/index.ts
// component=Menubar
import figma from 'figma'
import { swapIcon, jsText } from '../../figma/helpers'

const instance = figma.selectedInstance
const icon = instance.getBoolean('Show Icon') ? swapIcon(instance, 'Icon') : undefined
const example = figma.code`<!-- items: MenuItem[] = [{ label: '${jsText(instance.getString('Text'))}'${icon ? `, icon: '${icon}'` : ''}${instance.getBoolean('Show Submenu Icon') ? ', items: [...]' : ''} }] -->
<p-menubar [model]="items" />`
const imports = ["import { Menubar } from 'primeng/menubar';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'menubar-item',
  metadata: { nestable: true },
}

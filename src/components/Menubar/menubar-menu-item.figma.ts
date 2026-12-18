// url=<PRIMEONE>?node-id=14399-23662
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Menubar/index.ts
// component=Menubar
import figma from 'figma'
import { jsText } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- items: MenuItem[] = [{ label: '${jsText(instance.getString('Text'))}' }] -->
<p-menubar [model]="items" />`
const imports = ["import { Menubar } from 'primeng/menubar';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'menubar-menu-item',
  metadata: { nestable: true },
}

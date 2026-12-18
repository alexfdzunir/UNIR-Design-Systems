// url=<PRIMEONE>?node-id=6604-2705
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/PanelMenu/index.ts
// component=PanelMenu
import figma from 'figma'
import { jsText } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- items: MenuItem[] = [{ label: 'Panel', items: [{ label: '${jsText(instance.getString('Text'))}' }] }] -->
<p-panelmenu [model]="items" />`
const imports = ["import { PanelMenu } from 'primeng/panelmenu';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'panelmenu-item',
  metadata: { nestable: true },
}

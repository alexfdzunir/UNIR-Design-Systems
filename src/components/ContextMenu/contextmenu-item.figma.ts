// url=<PRIMEONE>?node-id=6580-26889
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/ContextMenu/index.ts
// component=ContextMenu
import figma from 'figma'
import { swapIcon, jsText } from '../../figma/helpers'

const instance = figma.selectedInstance
const icon = instance.getBoolean('Show Icon') ? swapIcon(instance, 'Icon') : undefined
const example = figma.code`<!-- items: MenuItem[] = [{ label: '${jsText(instance.getString('Text'))}'${icon ? `, icon: '${icon}'` : ''}${instance.getBoolean('Show Submenu Icon') ? ', items: [...]' : ''} }] -->
<p-contextmenu [target]="target" [model]="items" />`
const imports = ["import { ContextMenu } from 'primeng/contextmenu';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'contextmenu-item',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=6580-31293
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/MegaMenu/index.ts
// component=MegaMenu
import figma from 'figma'
import { swapIcon, jsText } from '../../figma/helpers'

const instance = figma.selectedInstance
const icon = instance.getBoolean('Show Icon') ? swapIcon(instance, 'Icon') : undefined
const example = figma.code`<!-- items: MegaMenuItem[] = [{ label: '${jsText(instance.getString('Text'))}'${icon ? `, icon: '${icon}'` : ''}${instance.getBoolean('Show Submenu Icon') ? ', items: [[...]]' : ''} }] -->
<p-megamenu [model]="items" />`
const imports = ["import { MegaMenu } from 'primeng/megamenu';", "import { MegaMenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'megamenu-item',
  metadata: { nestable: true },
}

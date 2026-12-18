// url=<PRIMEONE>?node-id=6580-31702
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/MegaMenu/index.ts
// component=MegaMenu
import figma from 'figma'

const example = figma.code`<!-- Column title: items: [[{ label: 'Group', items: [...] }]] -->
<p-megamenu [model]="items" />`
const imports = ["import { MegaMenu } from 'primeng/megamenu';", "import { MegaMenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'megamenu-submenu-label',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=487-29539
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/MegaMenu/index.ts
// component=MegaMenu
import figma from 'figma'

const example = figma.code`<!-- Overlay: the columns of a MegaMenuItem, items: MenuItem[][] -->
<p-megamenu [model]="items" />`
const imports = ["import { MegaMenu } from 'primeng/megamenu';", "import { MegaMenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'megamenu-overlay',
  metadata: { nestable: true },
}

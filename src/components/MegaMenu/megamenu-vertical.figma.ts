// url=<PRIMEONE>?node-id=487-29364
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/MegaMenu/index.ts
// component=MegaMenu
import figma from 'figma'

const example = figma.code`<p-megamenu [model]="items" orientation="vertical" />`
const imports = ["import { MegaMenu } from 'primeng/megamenu';", "import { MegaMenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'megamenu-vertical',
  metadata: { nestable: true },
}

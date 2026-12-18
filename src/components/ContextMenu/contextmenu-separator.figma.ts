// url=<PRIMEONE>?node-id=6580-27001
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/ContextMenu/index.ts
// component=ContextMenu
import figma from 'figma'

const example = figma.code`<!-- items: MenuItem[] = [..., { separator: true }, ...] -->
<p-contextmenu [target]="target" [model]="items" />`
const imports = ["import { ContextMenu } from 'primeng/contextmenu';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'contextmenu-separator',
  metadata: { nestable: true },
}

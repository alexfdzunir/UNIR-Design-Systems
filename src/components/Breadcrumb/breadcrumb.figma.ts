// url=<PRIMEONE>?node-id=185-6637
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Breadcrumb/index.ts
// component=Breadcrumb
import figma from 'figma'

const example = figma.code`<p-breadcrumb [model]="items" [home]="home" />`
const imports = ["import { Breadcrumb } from 'primeng/breadcrumb';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'breadcrumb',
  metadata: { nestable: true },
}

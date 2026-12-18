// url=<PRIMEONE>?node-id=14062-140795
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Topbar/index.ts
// component=PrimeOneTopbar
import figma from 'figma'

const example = figma.code`<!-- Section dropdown: the [sections] menu -->
<prime-one-topbar heading="Section Title" subtitle="Section subtitle" [sections]="sections" (back)="goBack()" />`
const imports = ["import { PrimeOneTopbar } from 'prime-one-ds';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'topbar-dropdown',
  metadata: { nestable: true },
}

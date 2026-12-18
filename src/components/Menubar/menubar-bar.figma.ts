// url=<PRIMEONE>?node-id=14469-89491
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Menubar/index.ts
// component=Menubar
import figma from 'figma'

const example = figma.code`<p-menubar [model]="items">
  <ng-template #start>
    <img src="assets/logo-foundations.svg" alt="Foundations" height="32" />
  </ng-template>
</p-menubar>`
const imports = ["import { Menubar } from 'primeng/menubar';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'menubar-bar',
  metadata: { nestable: true },
}

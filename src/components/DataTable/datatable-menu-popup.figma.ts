// url=<PRIMEONE>?node-id=13923-131404
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/DataTable/index.ts
// component=Table
import figma from 'figma'
import { text } from '../../figma/helpers'

const example = figma.code`<p-button (click)="rowMenu.toggle($event)" icon="ph ph-dots-three-vertical" text severity="secondary" ariaLabel="Acciones" />
<p-menu #rowMenu [model]="rowActions" [popup]="true" />`
const imports = ["import { TableModule } from 'primeng/table';", "import { Menu } from 'primeng/menu';", "import { Button } from 'primeng/button';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'datatable-menu-popup',
  metadata: { nestable: true },
}

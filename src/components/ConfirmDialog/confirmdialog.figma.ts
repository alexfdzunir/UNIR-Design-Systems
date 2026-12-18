// url=<PRIMEONE>?node-id=323-12317
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/ConfirmDialog/index.ts
// component=ConfirmDialog
import figma from 'figma'

const example = figma.code`<p-confirmdialog />
<p-button (click)="confirm()" label="Eliminar" severity="danger" />`
const imports = ["import { ConfirmDialog } from 'primeng/confirmdialog';", "import { Button } from 'primeng/button';", "import { ConfirmationService } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'confirmdialog',
  metadata: { nestable: true },
}

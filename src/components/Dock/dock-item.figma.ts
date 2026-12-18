// url=<PRIMEONE>?node-id=7215-121594
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Dock/index.ts
// component=Dock
import figma from 'figma'

const example = figma.code`<p-dock [model]="items" position="bottom">
  <ng-template #item let-item>
    <img [src]="item.icon" [alt]="item.label" width="100%" />
  </ng-template>
</p-dock>`
const imports = ["import { Dock } from 'primeng/dock';", "import { MenuItem } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'dock-item',
  metadata: { nestable: true },
}

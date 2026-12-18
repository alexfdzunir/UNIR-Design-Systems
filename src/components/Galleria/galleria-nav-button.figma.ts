// url=<PRIMEONE>?node-id=6616-23796
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Galleria/index.ts
// component=Galleria
import figma from 'figma'

const example = figma.code`<p-galleria [value]="images" [showItemNavigators]="true" [showThumbnails]="false">
  <ng-template #item let-item>
    <img [src]="item.itemImageSrc" [alt]="item.alt" style="width: 100%" />
  </ng-template>
</p-galleria>`
const imports = ["import { GalleriaModule } from 'primeng/galleria';"]

export default {
  example,
  imports,
  id: 'galleria-nav-button',
  metadata: { nestable: true },
}

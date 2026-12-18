// url=<PRIMEONE>?node-id=6616-23813
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Galleria/index.ts
// component=Galleria
import figma from 'figma'

const example = figma.code`<p-galleria [value]="images" [numVisible]="5" [showThumbnailNavigators]="true">
  <ng-template #item let-item>
    <img [src]="item.itemImageSrc" [alt]="item.alt" style="width: 100%" />
  </ng-template>
  <ng-template #thumbnail let-item>
    <img [src]="item.thumbnailImageSrc" [alt]="item.alt" />
  </ng-template>
</p-galleria>`
const imports = ["import { GalleriaModule } from 'primeng/galleria';"]

export default {
  example,
  imports,
  id: 'galleria-thumbnail-nav-button',
  metadata: { nestable: true },
}

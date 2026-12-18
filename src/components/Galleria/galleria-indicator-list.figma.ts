// url=<PRIMEONE>?node-id=6633-26015
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Galleria/index.ts
// component=Galleria
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<p-galleria [value]="images" [showIndicators]="true" [showThumbnails]="false"${is(instance, 'Inset') ? ' [showIndicatorsOnItem]="true"' : ''}${is(instance, 'Orientation', 'Vertical') ? ' indicatorsPosition="left"' : ''}>
  <ng-template #item let-item>
    <img [src]="item.itemImageSrc" [alt]="item.alt" style="width: 100%" />
  </ng-template>
</p-galleria>`
const imports = ["import { GalleriaModule } from 'primeng/galleria';"]

export default {
  example,
  imports,
  id: 'galleria-indicator-list',
  metadata: { nestable: true },
}

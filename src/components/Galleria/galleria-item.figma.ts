// url=<PRIMEONE>?node-id=6641-27284
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Galleria/index.ts
// component=Galleria
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const caption = instance.getBoolean('Show Caption')
const example = figma.code`<p-galleria [value]="images" [showThumbnails]="false"${is(instance, 'Navigator') ? ' [showItemNavigators]="true"' : ''}${is(instance, 'Inset Indicator') ? ' [showIndicators]="true" [showIndicatorsOnItem]="true"' : ''}>
  <ng-template #item let-item>
    <img [src]="item.itemImageSrc" [alt]="item.alt" style="width: 100%" />
  </ng-template>${caption ? `
  <ng-template #caption let-item>
    <h4>{{ item.title }}</h4>
  </ng-template>` : ''}
</p-galleria>`
const imports = ["import { GalleriaModule } from 'primeng/galleria';"]

export default {
  example,
  imports,
  id: 'galleria-item',
  metadata: { nestable: true },
}

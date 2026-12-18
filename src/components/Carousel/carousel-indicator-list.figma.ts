// url=<PRIMEONE>?node-id=6654-81998
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Carousel/index.ts
// component=Carousel
import figma from 'figma'

const example = figma.code`<p-carousel [value]="products" [numVisible]="3" [numScroll]="1" [showIndicators]="true">
  <ng-template #item let-product>
    <h4>{{ product.name }}</h4>
  </ng-template>
</p-carousel>`
const imports = ["import { Carousel } from 'primeng/carousel';"]

export default {
  example,
  imports,
  id: 'carousel-indicator-list',
  metadata: { nestable: true },
}

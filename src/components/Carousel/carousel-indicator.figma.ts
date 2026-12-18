// url=<PRIMEONE>?node-id=501-30353
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Carousel/index.ts
// component=Carousel
import figma from 'figma'

const example = figma.code`<!-- Indicator: one per page, active on the current one -->
<p-carousel [value]="products" [numVisible]="3" [numScroll]="1" [showIndicators]="true">
  <ng-template #item let-product>
    <h4>{{ product.name }}</h4>
  </ng-template>
</p-carousel>`
const imports = ["import { Carousel } from 'primeng/carousel';"]

export default {
  example,
  imports,
  id: 'carousel-indicator',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=498-27882
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Carousel/index.ts
// component=Carousel
import figma from 'figma'

const example = figma.code`<ng-template #item let-product>
  <h4>{{ product.name }}</h4>
  <p>{{ product.price }}</p>
</ng-template>`
const imports = ["import { Carousel } from 'primeng/carousel';"]

export default {
  example,
  imports,
  id: 'carousel-item',
  metadata: { nestable: true },
}

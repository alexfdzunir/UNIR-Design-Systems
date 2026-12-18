// url=<PRIMEONE>?node-id=3878-43015
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Galleria/index.ts
// component=Galleria
import figma from 'figma'

const example = figma.code`<ng-template #caption let-item>
  <h4>{{ item.title }}</h4>
  <p>{{ item.alt }}</p>
</ng-template>`
const imports = ["import { GalleriaModule } from 'primeng/galleria';"]

export default {
  example,
  imports,
  id: 'galleria-caption',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=6977-102040
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/ImageCompare/index.ts
// component=ImageCompare
import figma from 'figma'

const example = figma.code`<!-- Drag handle between both images -->
<p-image-compare>
  <ng-template #left>
    <img src="assets/antes.jpg" alt="Antes" />
  </ng-template>
  <ng-template #right>
    <img src="assets/despues.jpg" alt="Después" />
  </ng-template>
</p-image-compare>`
const imports = ["import { ImageCompare } from 'primeng/imagecompare';"]

export default {
  example,
  imports,
  id: 'imagecompare-handle',
  metadata: { nestable: true },
}

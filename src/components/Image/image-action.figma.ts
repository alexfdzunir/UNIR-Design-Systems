// url=<PRIMEONE>?node-id=3976-44165
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Image/index.ts
// component=Image
import figma from 'figma'

const example = figma.code`<!-- Preview toolbar action (zoom, rotate, close) -->
<p-image src="assets/imagen.jpg" alt="Imagen" width="250" preview />`
const imports = ["import { Image } from 'primeng/image';"]

export default {
  example,
  imports,
  id: 'image-action',
  metadata: { nestable: true },
}

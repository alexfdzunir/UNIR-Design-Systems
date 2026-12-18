// url=<PRIMEONE>?node-id=6650-34688
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Image/index.ts
// component=Image
import figma from 'figma'

const example = figma.code`<!-- Preview toolbar, shown with preview -->
<p-image src="assets/imagen.jpg" alt="Imagen" width="250" preview />`
const imports = ["import { Image } from 'primeng/image';"]

export default {
  example,
  imports,
  id: 'image-toolbar',
  metadata: { nestable: true },
}

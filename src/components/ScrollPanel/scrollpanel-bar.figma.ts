// url=<PRIMEONE>?node-id=6535-10522
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/ScrollPanel/index.ts
// component=ScrollPanel
import figma from 'figma'

const example = figma.code`<!-- Scrollbar, drawn when the content overflows -->
<p-scrollpanel [style]="{ width: '100%', height: '200px' }">
  <p>Contenido</p>
</p-scrollpanel>`
const imports = ["import { ScrollPanel } from 'primeng/scrollpanel';"]

export default {
  example,
  imports,
  id: 'scrollpanel-bar',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=290-12327
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Slider/index.ts
// component=Slider
import figma from 'figma'

const example = figma.code`<!-- Handle: one per value, two with [range] -->
<p-slider [(ngModel)]="value" />`
const imports = ["import { Slider } from 'primeng/slider';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'slider-handle',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=6209-8055
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/InputNumber/index.ts
// component=InputNumber
import figma from 'figma'

const example = figma.code`<p-inputnumber [(ngModel)]="value" [showButtons]="true" buttonLayout="horizontal" incrementButtonIcon="ph ph-plus" decrementButtonIcon="ph ph-minus" />`
const imports = ["import { InputNumber } from 'primeng/inputnumber';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'inputnumber-button',
  metadata: { nestable: true },
}

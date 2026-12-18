// url=<PRIMEONE>?node-id=17487-39308
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Inputchat/index.ts
// component=PrimeOneInputChat
import figma from 'figma'

const example = figma.code`<!-- Small action button inside the input -->
<prime-one-inputchat [(ngModel)]="message" (send)="send($event)" (attach)="openFilePicker()" />`
const imports = ["import { PrimeOneInputChat } from 'prime-one-ds';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'inputchat-button-small',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=13933-55576
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Inputchat/index.ts
// component=PrimeOneInputChat
import figma from 'figma'

const example = figma.code`<!-- Attach menu, opened by the + button -->
<prime-one-inputchat [(ngModel)]="message" (send)="send($event)" (attach)="openFilePicker()" />`
const imports = ["import { PrimeOneInputChat } from 'prime-one-ds';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'inputchat-menu-popup',
  metadata: { nestable: true },
}

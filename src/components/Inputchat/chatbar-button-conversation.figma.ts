// url=<PRIMEONE>?node-id=13549-34836
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Inputchat/index.ts
// component=PrimeOneInputChat
import figma from 'figma'

const example = figma.code`<!-- Send / stop button of the input -->
<prime-one-inputchat [(ngModel)]="message" (send)="send($event)" />`
const imports = ["import { PrimeOneInputChat } from 'prime-one-ds';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'chatbar-button-conversation',
  metadata: { nestable: true },
}

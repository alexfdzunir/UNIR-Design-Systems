// url=<PRIMEONE>?node-id=13549-34767
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Inputchat/index.ts
// component=PrimeOneInputChat
import figma from 'figma'

const instance = figma.selectedInstance
const example = figma.code`<prime-one-inputchat [(ngModel)]="message" placeholder="${instance.getString('Placeholder')}" (send)="send($event)" />`
const imports = ["import { PrimeOneInputChat } from 'prime-one-ds';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'chatbar-content',
  metadata: { nestable: true },
}

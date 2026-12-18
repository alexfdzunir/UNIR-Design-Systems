// url=<PRIMEONE>?node-id=13549-34788
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Inputchat/index.ts
// component=PrimeOneInputChat
import figma from 'figma'

const example = figma.code`<prime-one-inputchat [(ngModel)]="message" [recording]="true" recordingTime="0:01" (send)="send($event)" />`
const imports = ["import { PrimeOneInputChat } from 'prime-one-ds';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'chatbar-voice-waveform',
  metadata: { nestable: true },
}

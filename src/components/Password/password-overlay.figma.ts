// url=<PRIMEONE>?node-id=2109-41539
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Password/index.ts
// component=Password
import figma from 'figma'

const instance = figma.selectedInstance
const example = figma.code`<!-- Strength meter overlay, shown while typing -->
<p-password [(ngModel)]="password" [feedback]="true" promptLabel="${instance.getString('Title')}" weakLabel="Débil" mediumLabel="Media" strongLabel="Fuerte" />`
const imports = ["import { Password } from 'primeng/password';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'password-overlay',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=13944-156821
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Navbar/index.ts
// component=PrimeOneNavbar
import figma from 'figma'

const example = figma.code`<!-- actions = [{ icon: 'ph ph-bell', label: 'Notificaciones', badge: 3 }] -->
<prime-one-navbar logo="assets/logo-unir.svg" logoAlt="UNIR" [actions]="actions" [mobile]="true" (actionClick)="onAction($event)" />`
const imports = ["import { PrimeOneNavbar } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'navbar-bell-mobile',
  metadata: { nestable: true },
}

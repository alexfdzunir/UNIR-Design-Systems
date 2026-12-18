// url=<PRIMEONE>?node-id=14077-24011
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Navbar/index.ts
// component=PrimeOneNavbar
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- Menu opened by the menu button -->
<prime-one-navbar logo="assets/logo-unir.svg" logoAlt="UNIR" [actions]="actions"${is(instance, 'Contrast') ? ' [contrast]="true"' : ''} (menuToggle)="menuOpen = !menuOpen" />`
const imports = ["import { PrimeOneNavbar } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'navbar-menu-popup',
  metadata: { nestable: true },
}

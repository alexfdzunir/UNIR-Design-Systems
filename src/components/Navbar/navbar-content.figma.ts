// url=<PRIMEONE>?node-id=14037-134994
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Navbar/index.ts
// component=PrimeOneNavbar
import figma from 'figma'
import { prop, is } from '../../figma/helpers'

const instance = figma.selectedInstance
const content = String(prop(instance, 'Content') ?? 'Button')
const example = figma.code`<!-- ${content}: actions: NavbarAction[] = [{ icon, label, badge? }] -->
<prime-one-navbar logo="assets/logo-unir.svg" logoAlt="UNIR" [actions]="actions"${is(instance, 'Contrast') ? ' [contrast]="true"' : ''} (actionClick)="onAction($event)" />`
const imports = ["import { PrimeOneNavbar } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'navbar-content',
  metadata: { nestable: true },
}

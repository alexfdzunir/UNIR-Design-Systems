// url=<PRIMEONE>?node-id=14199-21885
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Sidebar/index.ts
// component=PrimeOneSidebar
import figma from 'figma'
import { is, jsText } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- sections: SidebarSection[] = [{ items: [{ label: '${jsText(instance.getString('Text'))}'${is(instance, 'State', 'Active') ? ', active: true' : ''} }] }] -->
<prime-one-sidebar [sections]="sections" [(collapsed)]="collapsed"${is(instance, 'Display', 'Mobile') ? ' [mobile]="true"' : ''} (itemClick)="navigate($event)" />`
const imports = ["import { PrimeOneSidebar } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'sidebar-submenu-items',
  metadata: { nestable: true },
}

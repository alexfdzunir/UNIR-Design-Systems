// url=<PRIMEONE>?node-id=14292-22439
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Sidebar/index.ts
// component=PrimeOneSidebar
import figma from 'figma'
import { swapIcon, is, jsText } from '../../figma/helpers'

const instance = figma.selectedInstance
const icon = swapIcon(instance, 'Icon')
const example = figma.code`<!-- sections: SidebarSection[] = [{ primary: true, items: [{ label: '${jsText(instance.getString('Text'))}'${icon ? `, icon: '${icon}'` : ''}${is(instance, 'State', 'Active') ? ', active: true' : ''} }] }] -->
<prime-one-sidebar [sections]="sections" [collapsed]="${is(instance, 'Collapse', 'Yes')}" (itemClick)="navigate($event)" />`
const imports = ["import { PrimeOneSidebar } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'sidebar-menu-item',
  metadata: { nestable: true },
}

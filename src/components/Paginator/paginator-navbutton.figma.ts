// url=<PRIMEONE>?node-id=394-18707
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Paginator/index.ts
// component=Paginator
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- ${is(instance, 'Type', 'Text') ? `Page ${instance.getString('Page Number')} link` : 'First/prev/next/last button'} -->
<p-paginator (onPageChange)="onPageChange($event)" [first]="first" [rows]="10" [totalRecords]="120" />`
const imports = ["import { Paginator } from 'primeng/paginator';"]

export default {
  example,
  imports,
  id: 'paginator-navbutton',
  metadata: { nestable: true },
}

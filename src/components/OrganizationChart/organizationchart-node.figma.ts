// url=<PRIMEONE>?node-id=434-25232
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/OrganizationChart/index.ts
// component=OrganizationChart
import figma from 'figma'
import { is, jsText } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- Node: { label: '${jsText(instance.getString('Text'))}', expanded: true, children: [...] } -->
<p-organization-chart [value]="data"${is(instance, 'Toggleable') ? ' [collapsible]="true"' : ''}${is(instance, 'Selected') ? ' selectionMode="single" [(selection)]="selectedNode"' : ''} />`
const imports = ["import { OrganizationChart } from 'primeng/organizationchart';", "import { TreeNode } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'organizationchart-node',
  metadata: { nestable: true },
}

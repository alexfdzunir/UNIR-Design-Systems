// url=<PRIMEONE>?node-id=1862-36951
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/OrganizationChart/index.ts
// component=OrganizationChart
import figma from 'figma'

const example = figma.code`<p-organization-chart [value]="data" [collapsible]="true" />`
const imports = ["import { OrganizationChart } from 'primeng/organizationchart';", "import { TreeNode } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'organizationchart-nodetogglebutton',
  metadata: { nestable: true },
}

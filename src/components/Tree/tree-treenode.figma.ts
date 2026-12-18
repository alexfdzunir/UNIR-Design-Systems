// url=<PRIMEONE>?node-id=421-21039
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Tree/index.ts
// component=Tree
import figma from 'figma'
import { swapIcon, is, jsText } from '../../figma/helpers'

const instance = figma.selectedInstance
const check = is(instance, 'Show Checkbox')
const example = figma.code`<!-- Node: { label: '${jsText(instance.getString('Text'))}'${instance.getBoolean('Show Icon') ? `, icon: '${swapIcon(instance, 'Icon') ?? 'ph ph-folder'}'` : ''}, children: [...] } -->
<p-tree [value]="nodes"${check ? ' selectionMode="checkbox" [(selection)]="selectedNodes"' : ''} />`
const imports = ["import { Tree } from 'primeng/tree';", "import { TreeNode } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'tree-treenode',
  metadata: { nestable: true },
}

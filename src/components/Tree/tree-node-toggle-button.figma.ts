// url=<PRIMEONE>?node-id=421-21102
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Tree/index.ts
// component=Tree
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- Toggler: ${is(instance, 'Toggle') ? 'expanded' : 'collapsed'} node with children -->
<p-tree [value]="nodes" />`
const imports = ["import { Tree } from 'primeng/tree';", "import { TreeNode } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'tree-node-toggle-button',
  metadata: { nestable: true },
}

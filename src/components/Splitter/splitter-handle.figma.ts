// url=<PRIMEONE>?node-id=6535-10489
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Splitter/index.ts
// component=Splitter
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<p-splitter [style]="{ height: '300px' }"${is(instance, 'Direction', 'Vertical') ? ' layout="vertical"' : ''}>
  <ng-template #panel>Panel 1</ng-template>
  <ng-template #panel>Panel 2</ng-template>
</p-splitter>`
const imports = ["import { Splitter } from 'primeng/splitter';"]

export default {
  example,
  imports,
  id: 'splitter-handle',
  metadata: { nestable: true },
}

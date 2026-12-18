// url=<PRIMEONE>?node-id=107-5077
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Inplace/index.ts
// component=Inplace
import figma from 'figma'

const instance = figma.selectedInstance
const example = figma.code`<ng-template #content>
  <p>${instance.getString('Text')}</p>
</ng-template>`
const imports = ["import { Inplace } from 'primeng/inplace';"]

export default {
  example,
  imports,
  id: 'inplace-content',
  metadata: { nestable: true },
}

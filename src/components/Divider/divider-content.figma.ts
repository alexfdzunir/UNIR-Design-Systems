// url=<PRIMEONE>?node-id=302-11826
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Divider/index.ts
// component=Divider
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const vertical = is(instance, 'Direction', 'Vertical')
const example = figma.code`<p-divider${vertical ? ' layout="vertical"' : ''} align="center">
  <b>${instance.getString('Text')}</b>
</p-divider>`
const imports = ["import { Divider } from 'primeng/divider';"]

export default {
  example,
  imports,
  id: 'divider-content',
  metadata: { nestable: true },
}

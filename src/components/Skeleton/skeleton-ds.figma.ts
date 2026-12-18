// url=<PRIMEONE>?node-id=12947-178229
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Skeleton/index.ts
// component=Skeleton
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance

const example = figma.code`<p-skeleton width="100%" height="1rem"${is(instance, 'Animation', 'Pulse') ? ' animation="none"' : ''} />`
const imports = ["import { Skeleton } from 'primeng/skeleton';"]

export default {
  example,
  imports,
  id: 'skeleton-ds',
  metadata: { nestable: true },
}

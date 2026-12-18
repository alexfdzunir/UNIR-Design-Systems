// url=<PRIMEONE>?node-id=373-13726
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Skeleton/index.ts
// component=Skeleton
import figma from 'figma'

const example = figma.code`<p-skeleton width="10rem" height="4rem" />`
const imports = ["import { Skeleton } from 'primeng/skeleton';"]

export default {
  example,
  imports,
  id: 'skeleton',
  metadata: { nestable: true },
}

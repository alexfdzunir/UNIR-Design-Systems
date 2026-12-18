// url=<PRIMEONE>?node-id=18259-28527
// component=Logo
import figma from 'figma'
import { logoTemplate } from './logo'

const instance = figma.selectedInstance
const { example, imports } = logoTemplate(instance, 'logo-newman', 'Newman')

export default {
  example,
  imports,
  id: 'logo-newman',
  metadata: { nestable: true },
}

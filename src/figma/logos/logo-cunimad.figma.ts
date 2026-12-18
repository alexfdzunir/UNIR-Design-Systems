// url=<PRIMEONE>?node-id=18259-28428
// component=Logo
import figma from 'figma'
import { logoTemplate } from './logo'

const instance = figma.selectedInstance
const { example, imports } = logoTemplate(instance, 'logo-cunimad', 'CUNIMAD')

export default {
  example,
  imports,
  id: 'logo-cunimad',
  metadata: { nestable: true },
}

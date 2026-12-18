// url=<PRIMEONE>?node-id=18259-28476
// component=Logo
import figma from 'figma'
import { logoTemplate } from './logo'

const instance = figma.selectedInstance
const { example, imports } = logoTemplate(instance, 'logo-internaciones', 'Internaciones')

export default {
  example,
  imports,
  id: 'logo-internaciones',
  metadata: { nestable: true },
}

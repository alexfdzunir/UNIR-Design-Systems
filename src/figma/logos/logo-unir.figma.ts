// url=<PRIMEONE>?node-id=18259-29793
// component=Logo
import figma from 'figma'
import { logoTemplate } from './logo'

const instance = figma.selectedInstance
const { example, imports } = logoTemplate(instance, 'logo-unir', 'UNIR', ['Color', 'Align'])

export default {
  example,
  imports,
  id: 'logo-unir',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=18259-29820
// component=Logo
import figma from 'figma'
import { logoTemplate } from './logo'

const instance = figma.selectedInstance
const { example, imports } = logoTemplate(instance, 'logo-unir-fp', 'UNIR FP', ['Color', 'Align'])

export default {
  example,
  imports,
  id: 'logo-unir-fp',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=18259-29811
// component=Logo
import figma from 'figma'
import { logoTemplate } from './logo'

const instance = figma.selectedInstance
const { example, imports } = logoTemplate(instance, 'logo-unir-foundation', 'UNIR Foundation', ['Color', 'Align'])

export default {
  example,
  imports,
  id: 'logo-unir-foundation',
  metadata: { nestable: true },
}

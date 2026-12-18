// url=<PRIMEONE>?node-id=18264-47304
// component=Logo
import figma from 'figma'
import { logoTemplate } from './logo'

const instance = figma.selectedInstance
const { example, imports } = logoTemplate(instance, 'logo-grid', 'Logos UNIR', ['Color'])

export default {
  example,
  imports,
  id: 'logo-grid',
  metadata: { nestable: true },
}

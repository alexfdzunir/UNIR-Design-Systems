// url=<PRIMEONE>?node-id=18259-28103
// component=Logo
import figma from 'figma'
import { logoTemplate } from './logo'

const instance = figma.selectedInstance
const { example, imports } = logoTemplate(instance, 'logo-unipro', 'UNIPRO', ['Color'], ['Symbol Only', 'Horizontal', 'Vertical', 'Hide Tag'])

export default {
  example,
  imports,
  id: 'logo-unipro',
  metadata: { nestable: true },
}

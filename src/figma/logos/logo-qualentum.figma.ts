// url=<PRIMEONE>?node-id=18259-27948
// component=Logo
import figma from 'figma'
import { logoTemplate } from './logo'

const instance = figma.selectedInstance
const { example, imports } = logoTemplate(instance, 'logo-qualentum', 'Qualentum', ['Color'], ['Symbol Only'])

export default {
  example,
  imports,
  id: 'logo-qualentum',
  metadata: { nestable: true },
}

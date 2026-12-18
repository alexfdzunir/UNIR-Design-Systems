// url=<PRIMEONE>?node-id=18259-27112
// component=Logo
import figma from 'figma'
import { logoTemplate } from './logo'

const instance = figma.selectedInstance
const { example, imports } = logoTemplate(instance, 'logo-miu', 'MIU', ['Color', 'Orientation'], ['Tag vertical', 'Tag horizontal'])

export default {
  example,
  imports,
  id: 'logo-miu',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=18265-47810
// component=Logo
import figma from 'figma'
import { logoTemplate } from './logo'

const instance = figma.selectedInstance
const { example, imports } = logoTemplate(instance, 'logo-small', 'UNIR', ['Style', 'Size'])

export default {
  example,
  imports,
  id: 'logos-small',
  metadata: { nestable: true },
}

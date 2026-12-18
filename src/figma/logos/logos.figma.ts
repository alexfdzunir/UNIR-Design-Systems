// url=<PRIMEONE>?node-id=14026-89536
// component=Logo
import figma from 'figma'
import { prop } from '../helpers'
import { logoTemplate } from './logo'

const instance = figma.selectedInstance
const { example, imports } = logoTemplate(instance, 'logo', String(prop(instance, 'Brand') ?? 'UNIR'), ['Brand', 'Style', 'Size'])

export default {
  example,
  imports,
  id: 'logos',
  metadata: { nestable: true },
}

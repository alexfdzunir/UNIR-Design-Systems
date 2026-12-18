// url=<PRIMEONE>?node-id=18259-29802
// component=Logo
import figma from 'figma'
import { logoTemplate } from './logo'

const instance = figma.selectedInstance
const { example, imports } = logoTemplate(instance, 'logo-unir-larioja', 'UNIR La Rioja', ['Color', 'Align'])

export default {
  example,
  imports,
  id: 'logo-unir-larioja',
  metadata: { nestable: true },
}

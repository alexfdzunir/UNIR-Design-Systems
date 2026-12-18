// url=<PRIMEONE>?node-id=18259-27442
// component=Logo
import figma from 'figma'
import { logoTemplate } from './logo'

const instance = figma.selectedInstance
const { example, imports } = logoTemplate(instance, 'logo-dks', 'DKS', ['Color'], ['Symbol Only'])

export default {
  example,
  imports,
  id: 'logo-dks',
  metadata: { nestable: true },
}

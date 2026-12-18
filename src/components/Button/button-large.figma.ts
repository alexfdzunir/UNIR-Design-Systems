// url=<PRIMEONE>?node-id=7596-35989
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Button/index.ts
// component=Button
import figma from 'figma'
import { buttonTemplate } from '../../figma/templates/button'

const { example, imports } = buttonTemplate(figma.selectedInstance, 'large')

export default {
  example,
  imports,
  id: 'button-large',
  metadata: { nestable: true },
}

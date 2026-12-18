// url=<PRIMEONE>?node-id=10-125
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Button/index.ts
// component=Button
import figma from 'figma'
import { buttonTemplate } from '../../figma/templates/button'

const { example, imports } = buttonTemplate(figma.selectedInstance)

export default {
  example,
  imports,
  id: 'button',
  metadata: { nestable: true },
}

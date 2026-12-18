// url=<PRIMEONE>?node-id=12837-144193
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Button/index.ts
// component=Button
import figma from 'figma'
import { buttonTemplate } from '../../figma/templates/button'

const { example, imports } = buttonTemplate(figma.selectedInstance, 'small')

export default {
  example,
  imports,
  id: 'semantic-button-small',
  metadata: { nestable: true },
}

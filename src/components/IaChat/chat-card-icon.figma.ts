// url=<PRIMEONE>?node-id=20094-7435
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/IaChat/index.ts
// component=PrimeOneHistoryItem
import figma from 'figma'
import { text, flag } from '../../figma/helpers'

const instance = figma.selectedInstance
const icon = instance.getEnum('Icon', { Pin: 'ph ph-push-pin', Flag: 'ph ph-flag', Trash: 'ph ph-trash' })
const example = figma.code`<p-button icon="${icon}" text rounded severity="secondary" ariaLabel="${instance.getEnum('Icon', { Pin: 'Fijar', Flag: 'Marcar', Trash: 'Eliminar' })}" />`
const imports = ["import { Button } from 'primeng/button';"]

export default {
  example,
  imports,
  id: 'chat-card-icon',
  metadata: { nestable: true },
}

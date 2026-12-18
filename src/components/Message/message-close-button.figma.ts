// url=<PRIMEONE>?node-id=6645-33820
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Message/index.ts
// component=Message
import figma from 'figma'
import { prop, attr } from '../../figma/helpers'
import { sizeOf } from '../../figma/templates/field'

const instance = figma.selectedInstance
const severity = String(prop(instance, 'Severity') ?? 'Info').toLowerCase()
const size = sizeOf(prop(instance, 'Size'))
const example = figma.code`<p-message severity="${severity}" closable${attr('size', size)}>Mensaje</p-message>`
const imports = ["import { Message } from 'primeng/message';"]

export default {
  example,
  imports,
  id: 'message-close-button',
  metadata: { nestable: true },
}

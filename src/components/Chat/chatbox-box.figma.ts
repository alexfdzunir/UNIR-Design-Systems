// url=<PRIMEONE>?node-id=16267-7367
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Chat/index.ts
// component=PrimeOneChatMessage
import figma from 'figma'
import { text, is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<prime-one-chat-message${is(instance, 'Display', 'mobile') ? ' [mobile]="true"' : ''}>{{ message.text }}</prime-one-chat-message>`
const imports = ["import { PrimeOneChatMessage } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'chatbox-box',
  metadata: { nestable: true },
}

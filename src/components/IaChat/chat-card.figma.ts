// url=<PRIMEONE>?node-id=19561-202535
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/IaChat/index.ts
// component=PrimeOneHistoryItem
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<prime-one-history-item [label]="chat.title" [time]="chat.time"${is(instance, 'State', 'Active') ? ' [active]="true"' : ''} (select)="openConversation()" />`
const imports = ["import { PrimeOneHistoryItem } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'chat-card',
  metadata: { nestable: true },
}

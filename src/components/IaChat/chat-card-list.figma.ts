// url=<PRIMEONE>?node-id=20070-8640
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/IaChat/index.ts
// component=PrimeOneHistoryItem
import figma from 'figma'
import { is, jsText } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<prime-one-history-item label="${jsText(instance.getString('Remitente'))}" time="${instance.getString('Fecha')}"${is(instance, 'State', 'Selected') ? ' [active]="true"' : ''} (select)="openConversation()" />`
const imports = ["import { PrimeOneHistoryItem } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'chat-card-list',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=19723-40137
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/IaChat/index.ts
// component=PrimeOneHistoryItem
import figma from 'figma'
import { is, jsText } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- Mail card: no dedicated component yet, closest is the history item -->
<prime-one-history-item label="${jsText(instance.getString('Remitente'))}" time="${instance.getString('Fecha')}"${is(instance, 'State', 'Open') ? ' [active]="true"' : ''} (select)="openMail()" />`
const imports = ["import { PrimeOneHistoryItem } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'mail-sidebar-card',
  metadata: { nestable: true },
}

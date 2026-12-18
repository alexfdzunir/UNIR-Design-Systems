// url=<PRIMEONE>?node-id=20099-10074
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/IaChat/index.ts
// component=PrimeOneHistoryItem
import figma from 'figma'

const example = figma.code`<!-- Mail list: no dedicated component yet, one history item per mail -->
@for (mail of mails; track mail.id) {
  <prime-one-history-item [label]="mail.from" [time]="mail.date" [active]="mail.id === openId" (select)="openMail(mail)" />
}`
const imports = ["import { PrimeOneHistoryItem } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'mail-sidebar',
  metadata: { nestable: true },
}

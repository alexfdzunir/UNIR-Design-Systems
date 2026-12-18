// url=<PRIMEONE>?node-id=14343-209239
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/TapBar/index.ts
// component=PrimeOneTapbar
import figma from 'figma'
import { prop, jsText } from '../../figma/helpers'

const instance = figma.selectedInstance
const label = String(prop(instance, 'Item') ?? 'Item')
const example = figma.code`<!-- items: TapbarItem[] = [{ value: '${jsText(label.toLowerCase())}', label: '${jsText(label)}', icon: 'ph ph-...' }] -->
<prime-one-tapbar [items]="items" [(active)]="section"${instance.getBoolean('Text') ? '' : ' [showLabels]="false"'} />`
const imports = ["import { PrimeOneTapbar } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'tapbar-icon',
  metadata: { nestable: true },
}

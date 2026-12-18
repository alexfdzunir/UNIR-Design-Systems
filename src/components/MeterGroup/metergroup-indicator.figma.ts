// url=<PRIMEONE>?node-id=6962-59103
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/MeterGroup/index.ts
// component=MeterGroup
import figma from 'figma'
import { swapIcon, is } from '../../figma/helpers'

const instance = figma.selectedInstance
const icon = is(instance, 'Type', 'Icon') ? swapIcon(instance, 'Icon') : undefined
const example = figma.code`<!-- meters: MeterItem[] = [{ label: 'Apps', value: 16, color: '#34d399'${icon ? `, icon: '${icon}'` : ''} }] -->
<p-metergroup [value]="meters" />`
const imports = ["import { MeterGroup } from 'primeng/metergroup';", "import { MeterItem } from 'primeng/types/metergroup';"]

export default {
  example,
  imports,
  id: 'metergroup-indicator',
  metadata: { nestable: true },
}

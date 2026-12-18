// url=<PRIMEONE>?node-id=623-36926
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Tooltip/index.ts
// component=Tooltip
import figma from 'figma'

const instance = figma.selectedInstance
const position = instance.getEnum('Direction', { Right: 'right', Left: 'left', Down: 'bottom', Up: 'top' })

const example = figma.code`<span pTooltip="${instance.getString('Text')}" tooltipPosition="${position}">Elemento</span>`
const imports = ["import { Tooltip } from 'primeng/tooltip';"]

export default {
  example,
  imports,
  id: 'tooltip-tooltip',
  metadata: { nestable: true },
}

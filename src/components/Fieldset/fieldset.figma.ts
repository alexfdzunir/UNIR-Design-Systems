// url=<PRIMEONE>?node-id=306-11917
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Fieldset/index.ts
// component=Fieldset
import figma from 'figma'
import { is, part, slotCode } from '../../figma/helpers'

const instance = figma.selectedInstance
const legend = part(instance, '_fieldset-legend')
const toggleable = is(instance, 'Toggleable')
const slot = instance.getBoolean('Show Slot') ? slotCode(instance, 'Slot') : undefined
const text = instance.getBoolean('Show Text') ? '\n  <p>Contenido</p>' : ''

const example = figma.code`<p-fieldset legend="${legend ? legend.getString('Header') : 'Legend'}"${toggleable ? ' [toggleable]="true"' : ''}${toggleable && is(instance, 'Collapsed') ? ' [collapsed]="true"' : ''}>${text}${slot ? figma.code`\n  ${slot}` : ''}
</p-fieldset>`
const imports = ["import { Fieldset } from 'primeng/fieldset';"]

export default {
  example,
  imports,
  id: 'fieldset',
  metadata: { nestable: true },
}

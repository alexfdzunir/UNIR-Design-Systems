// url=<PRIMEONE>?node-id=7462-106727
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/FloatLabel/index.ts
// component=IftaLabel
import figma from 'figma'
import { is, flag } from '../../figma/helpers'
import { P } from '../../figma/props'

const instance = figma.selectedInstance
const example = figma.code`<p-iftalabel>
  <input pInputText id="field" [(ngModel)]="value"${flag('invalid', is(instance, P.invalid))}${flag('disabled', is(instance, P.disabled))} />
  <label for="field">Label</label>
</p-iftalabel>`
const imports = ["import { IftaLabel } from 'primeng/iftalabel';", "import { InputText } from 'primeng/inputtext';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'iftalabel',
  metadata: { nestable: true },
}

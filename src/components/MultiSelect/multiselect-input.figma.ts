// url=<PRIMEONE>?node-id=6220-7021
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/MultiSelect/index.ts
// component=MultiSelect
import figma from 'figma'
import { flag } from '../../figma/helpers'
import { FORMS, fieldImports, readField, stateAttrs, wrapField } from '../../figma/templates/field'

const instance = figma.selectedInstance
const f = readField(instance, 'multiselect')
const control = `<p-multiselect inputId="${f.id}" [options]="options" [(ngModel)]="selected" optionLabel="name"${flag('showClear', f.showClear)}${stateAttrs(f)} />`
const example = figma.code`${wrapField(f, control)}`
const imports = fieldImports(f, ["import { MultiSelect } from 'primeng/multiselect';", FORMS])

export default {
  example,
  imports,
  id: 'multiselect-input',
  metadata: { nestable: true },
}

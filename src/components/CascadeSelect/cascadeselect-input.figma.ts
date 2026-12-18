// url=<PRIMEONE>?node-id=6127-58049
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/CascadeSelect/index.ts
// component=CascadeSelect
import figma from 'figma'
import { flag } from '../../figma/helpers'
import { FORMS, fieldImports, readField, stateAttrs, wrapField } from '../../figma/templates/field'

const instance = figma.selectedInstance
const f = readField(instance, 'cascadeselect')
const control = `<p-cascadeselect inputId="${f.id}" [(ngModel)]="selected" [options]="countries" optionLabel="name" optionGroupLabel="name" [optionGroupChildren]="['states', 'cities']"${flag('showClear', f.showClear)}${stateAttrs(f)} />`
const example = figma.code`${wrapField(f, control)}`
const imports = fieldImports(f, ["import { CascadeSelect } from 'primeng/cascadeselect';", FORMS])

export default {
  example,
  imports,
  id: 'cascadeselect-input',
  metadata: { nestable: true },
}

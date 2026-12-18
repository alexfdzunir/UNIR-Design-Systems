// url=<PRIMEONE>?node-id=6681-8770
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/AutoComplete/index.ts
// component=AutoComplete
import figma from 'figma'
import { FORMS, fieldImports, readField, stateAttrs, wrapField } from '../../figma/templates/field'

const instance = figma.selectedInstance
const f = readField(instance, 'autocomplete')
const control = `<p-autocomplete inputId="${f.id}" [(ngModel)]="selected" [suggestions]="items" (completeMethod)="search($event)" multiple${stateAttrs(f)} />`
const example = figma.code`${wrapField(f, control)}`
const imports = fieldImports(f, ["import { AutoComplete } from 'primeng/autocomplete';", FORMS])

export default {
  example,
  imports,
  id: 'autocomplete-input-multiple',
  metadata: { nestable: true },
}

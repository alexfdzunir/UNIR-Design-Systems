// url=<PRIMEONE>?node-id=12564-133339
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/DocumentType/index.ts
// component=PrimeOneDocumentType
import figma from 'figma'
import { is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- Disabled until a country is chosen -->
<prime-one-documenttype [(ngModel)]="documentType" [disabled]="true"${is(instance, 'Size', 'Sm') ? ' size="small"' : ''} />`
const imports = ["import { PrimeOneDocumentType } from 'prime-one-ds';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'country-dependency-disabled',
  metadata: { nestable: true },
}

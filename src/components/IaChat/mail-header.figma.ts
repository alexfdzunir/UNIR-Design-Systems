// url=<PRIMEONE>?node-id=20099-10729
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/IaChat/index.ts
// component=PrimeOneHistoryItem
import figma from 'figma'
import { text, is } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- Mail list header: no dedicated component yet -->
<div class="flex items-center gap-2">${instance.getBoolean('Seleccionar todo') ? `
  <p-checkbox [(ngModel)]="allSelected" [binary]="true" inputId="select-all" />
  <label for="select-all">Seleccionar todo</label>` : ''}${is(instance, 'Actions', 'Yes') ? `
  <p-button icon="ph ph-trash" text rounded severity="secondary" ariaLabel="Eliminar" />` : ''}
</div>`
const imports = ["import { Checkbox } from 'primeng/checkbox';", "import { Button } from 'primeng/button';", "import { FormsModule } from '@angular/forms';"]

export default {
  example,
  imports,
  id: 'mail-header',
  metadata: { nestable: true },
}

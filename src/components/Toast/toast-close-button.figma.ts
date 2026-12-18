// url=<PRIMEONE>?node-id=6649-34435
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Toast/index.ts
// component=Toast
import figma from 'figma'
import { prop, is } from '../../figma/helpers'

const instance = figma.selectedInstance
const severity = String(prop(instance, 'Severity') ?? 'Info').toLowerCase()
const example = figma.code`<!-- Close button of a ${severity} toast, shown when closable is not false -->
<p-toast />`
const imports = ["import { Toast } from 'primeng/toast';", "import { MessageService } from 'primeng/api';"]

export default {
  example,
  imports,
  id: 'toast-close-button',
  metadata: { nestable: true },
}

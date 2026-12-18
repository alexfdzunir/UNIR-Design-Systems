// url=<PRIMEONE>?node-id=12371-104526
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/FileUpload/index.ts
// component=FileUpload
import figma from 'figma'

const example = figma.code`<!-- Central docs status of an uploaded file -->
<p-fileupload name="files[]" url="/api/upload" multiple chooseLabel="Subir archivos" />`
const imports = ["import { FileUpload } from 'primeng/fileupload';"]

export default {
  example,
  imports,
  id: 'fileupload-centraldocs',
  metadata: { nestable: true },
}

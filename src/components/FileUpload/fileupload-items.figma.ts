// url=<PRIMEONE>?node-id=14270-60870
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/FileUpload/index.ts
// component=FileUpload
import figma from 'figma'

const example = figma.code`<!-- Selected files list -->
<p-fileupload name="files[]" url="/api/upload" multiple [maxFileSize]="10000000" chooseLabel="Subir archivos" />`
const imports = ["import { FileUpload } from 'primeng/fileupload';"]

export default {
  example,
  imports,
  id: 'fileupload-items',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=14270-61050
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/FileUpload/index.ts
// component=FileUpload
import figma from 'figma'
import { prop } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<!-- File icon (${String(prop(instance, 'Type') ?? 'Archive')}) of a file row -->
<p-fileupload name="files[]" url="/api/upload" multiple chooseLabel="Subir archivos" />`
const imports = ["import { FileUpload } from 'primeng/fileupload';"]

export default {
  example,
  imports,
  id: 'fileupload-elements',
  metadata: { nestable: true },
}

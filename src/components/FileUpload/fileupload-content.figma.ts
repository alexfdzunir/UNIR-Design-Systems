// url=<PRIMEONE>?node-id=14270-60949
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/FileUpload/index.ts
// component=FileUpload
import figma from 'figma'

const example = figma.code`<p-fileupload name="files[]" url="/api/upload" multiple chooseLabel="Subir archivos">
  <ng-template #empty>
    <p>Arrastra aquí tus archivos</p>
  </ng-template>
</p-fileupload>`
const imports = ["import { FileUpload } from 'primeng/fileupload';"]

export default {
  example,
  imports,
  id: 'fileupload-content',
  metadata: { nestable: true },
}

// url=<PRIMEONE>?node-id=12371-104586
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/FileUpload/index.ts
// component=FileUpload
import figma from 'figma'
import { is, flag } from '../../figma/helpers'

const instance = figma.selectedInstance
const example = figma.code`<p-fileupload mode="basic" name="file" url="/api/upload" chooseLabel="Subir archivo"${flag('disabled', is(instance, 'State', 'Disabled'))} />`
const imports = ["import { FileUpload } from 'primeng/fileupload';"]

export default {
  example,
  imports,
  id: 'fileupload-input',
  metadata: { nestable: true },
}

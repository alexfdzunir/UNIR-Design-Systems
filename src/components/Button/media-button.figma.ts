// url=<PRIMEONE>?node-id=18725-23541
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Button/index.ts
// component=Button
import figma from 'figma'
import { is, attr, flag } from '../../figma/helpers'

const instance = figma.selectedInstance
const size = instance.getEnum('Size', { SM: 'small', MD: undefined, LG: 'large' })
const example = figma.code`<p-button icon="ph-fill ph-play" rounded ariaLabel="Reproducir"${attr('size', size)}${flag('disabled', is(instance, 'Disabled'))} />`
const imports = ["import { Button } from 'primeng/button';"]

export default {
  example,
  imports,
  id: 'media-button',
  metadata: { nestable: true },
}

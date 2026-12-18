import figma from 'figma'
import type { InstanceHandle } from 'figma'
import { prop } from '../helpers'

const kebab = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

// Logos have no component in prime-one-ds: the SVG is exported from Figma and used as an image.
// File name: logo name + the value of each variant + the On/Yes toggles, e.g. logo-unir-color-horizontal.svg
export function logoTemplate(instance: InstanceHandle, name: string, alt: string, variants: string[] = [], toggles: string[] = []) {
  const values = variants.map((p) => prop(instance, p)).filter((v): v is string => typeof v === 'string').map(kebab)
  const on = toggles.filter((p) => ['On', 'Yes'].includes(String(prop(instance, p)))).map(kebab)
  const file = [name, ...values, ...on].join('-')
  return {
    example: figma.code`<img src="assets/logos/${file}.svg" alt="${alt}" />`,
    imports: [] as string[],
  }
}

// url=<PRIMEONE>?node-id=16944-44255
// source=https://github.com/alexfdzunir/UNIR-Design-Systems/blob/main/src/components/Card/index.ts
// component=PrimeOneCard
import figma from 'figma'
import { text, prop } from '../../figma/helpers'

const instance = figma.selectedInstance
const type = String(prop(instance, 'Type') ?? 'text')
const input = ({ title: 'heading="Title"', subtitle: 'subtitle="Subtitle"', text: 'text="Text"', bullet: "[bullets]=\"['Bullet']\"", metric: 'metric="00" metricUnit="unit"', label: "labelCaption=\"Label\" [labelValues]=\"['Value']\"" } as Record<string, string>)[type] ?? 'text="Text"'
const example = figma.code`<!-- Content block (${type}) of prime-one-card -->
<prime-one-card ${input} />`
const imports = ["import { PrimeOneCard } from 'prime-one-ds';"]

export default {
  example,
  imports,
  id: 'card-content-text',
  metadata: { nestable: true },
}

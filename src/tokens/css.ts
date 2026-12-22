import { BRIDGE, type Bridge } from './bridge'
import { formatColor, type ColorFormat, type Hsl } from './color'
import type { PrimitiveRef } from './primitives'
import { SYSTEM_BRIDGE, systemLines, type SystemTokens } from './system'
import { SEMANTIC_NAMES, type SemanticMapping, type Theme } from './semantic'

export interface TokenSet {
  primitives: Record<PrimitiveRef, Hsl>
  semantic: Record<Theme, SemanticMapping>
  system: SystemTokens
  bridge?: Bridge
}

const block = (selector: string, lines: string[]) =>
  `${selector} {\n${lines.map((line) => `  ${line}`).join('\n')}\n}`

export function buildCss({ primitives, semantic, system, bridge = BRIDGE }: TokenSet, format: ColorFormat = 'hsl'): string {
  const primitiveLines = Object.entries(primitives).map(
    ([ref, color]) => `--p-${ref}: ${formatColor(color, format)};`,
  )
  const { primitiveLines: systemPrimitives, semanticLines: systemSemantic } = systemLines(system)
  const semanticLines = (theme: Theme) =>
    SEMANTIC_NAMES.map((name) => `--brand-${name}: var(--p-${semantic[theme][name]});`)
  const bridgeLines = [
    ...Object.entries(bridge).map(([variable, name]) => `--${variable}: var(--brand-${name});`),
    ...Object.entries(SYSTEM_BRIDGE).map(([variable, value]) => `--${variable}: ${value};`),
    '--magic-gradient: linear-gradient(135deg, var(--brand-magic-gradient-from), var(--brand-magic-gradient-to));',
  ]

  return [
    block(':root', [...primitiveLines, ...systemPrimitives]),
    block(':root', [...semanticLines('light'), ...systemSemantic]),
    block('.dark', semanticLines('dark')),
    // El puente se declara en ambos para que resuelva las semánticas del tema activo.
    block(':root,\n.dark', bridgeLines),
  ].join('\n\n')
}

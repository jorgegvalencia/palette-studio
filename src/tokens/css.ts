import { BRIDGE, type Bridge } from './bridge'
import { formatColor, type ColorFormat, type Hsl } from './color'
import type { PrimitiveRef } from './primitives'
import { SYSTEM_BRIDGE, systemLines, type SystemTokens } from './system'
import { isLiteralColor, resolveSemantic, SEMANTIC_NAMES, type SemanticMapping, type Theme } from './semantic'

export interface TokenSet {
  primitives: Record<PrimitiveRef, Hsl>
  semantic: Record<Theme, SemanticMapping>
  system: SystemTokens
  bridge?: Bridge
}

const block = (selector: string, lines: string[]) =>
  `${selector} {\n${lines.map((line) => `  ${line}`).join('\n')}\n}`

/** Con `included`, solo se escriben esas variables; sin él, todas. */
export function buildCss(
  { primitives, semantic, system, bridge = BRIDGE }: TokenSet,
  format: ColorFormat = 'hsl',
  included?: ReadonlySet<string>,
): string {
  const primitiveLines = Object.entries(primitives).map(
    ([ref, color]) => `--p-${ref}: ${formatColor(color, format)};`,
  )
  const { primitiveLines: systemPrimitives, semanticLines: systemSemantic } = systemLines(system)
  const semanticLines = (theme: Theme) =>
    SEMANTIC_NAMES.map((name) => {
      const value = semantic[theme][name]
      const output = isLiteralColor(value) ? formatColor(resolveSemantic(primitives, value), format) : `var(--p-${value})`
      return `--brand-${name}: ${output};`
    })
  const bridgeLines = [
    ...Object.entries(bridge).map(([variable, name]) => `--${variable}: var(--brand-${name});`),
    ...Object.entries(SYSTEM_BRIDGE).map(([variable, value]) => `--${variable}: ${value};`),
    '--magic-gradient: linear-gradient(135deg, var(--brand-magic-gradient-from), var(--brand-magic-gradient-to));',
  ]

  const blocks: [string, string[]][] = [
    [':root', [...primitiveLines, ...systemPrimitives]],
    [':root', [...semanticLines('light'), ...systemSemantic]],
    ['.dark', semanticLines('dark')],
    // El puente se declara en ambos para que resuelva las semánticas del tema activo.
    [':root,\n.dark', bridgeLines],
  ]

  return blocks
    .map(([selector, lines]) => {
      const kept = included ? lines.filter((line) => included.has(line.slice(0, line.indexOf(':')))) : lines
      return kept.length ? block(selector, kept) : ''
    })
    .filter(Boolean)
    .join('\n\n')
}

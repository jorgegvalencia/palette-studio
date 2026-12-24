/** Quién usa a quién entre las tres capas, para saber a qué afecta cada token. */
import type { Bridge } from './bridge'
import { isLiteralColor, SEMANTIC_NAMES, type SemanticMapping } from './semantic'
import { SYSTEM_BRIDGE, SYSTEM_NAMES, SYSTEM_SEMANTIC, type SystemName } from './system'

export interface TokenLinks {
  /** Referencias semánticas del tema que se está viendo. */
  semantic: SemanticMapping
  bridge: Bridge
  system: Record<SystemName, string>
}

/** Variable CSS → variables a las que apunta directamente. */
export function tokenReferences({ semantic, bridge, system }: TokenLinks): Map<string, string[]> {
  return new Map([
    // Un color libre no depende de ninguna primitiva.
    ...SEMANTIC_NAMES.map(
      (name) => [`--brand-${name}`, isLiteralColor(semantic[name]) ? [] : [`--p-${semantic[name]}`]] as const,
    ),
    ...SYSTEM_NAMES.map((name) => [`--brand-${name}`, [`--p-${SYSTEM_SEMANTIC[name].group}-${system[name]}`]] as const),
    ...Object.entries(bridge).map(([variable, name]) => [`--${variable}`, [`--brand-${name}`]] as const),
    ...Object.entries(SYSTEM_BRIDGE).map(
      ([variable, value]) => [`--${variable}`, [...value.matchAll(/var\((--[\w-]+)\)/g)].map((match) => match[1]!)] as const,
    ),
    ['--magic-gradient', ['--brand-magic-gradient-from', '--brand-magic-gradient-to']] as const,
  ].map(([name, targets]) => [name, [...targets]]))
}

const isBridgeLevel = (name: string) => !name.startsWith('--p-') && !name.startsWith('--brand-')

/** Tokens que apuntan directamente a `token`. */
export const directUsers = (references: Map<string, string[]>, token: string) =>
  [...references].filter(([, targets]) => targets.includes(token)).map(([name]) => name)

/** Variables de shadcn-vue y Tailwind (sin `--`) que cambian al cambiar `token`. */
export function affectedVariables(references: Map<string, string[]>, token: string): string[] {
  if (isBridgeLevel(token)) return [token.slice(2)]
  return [...new Set(directUsers(references, token).flatMap((user) => affectedVariables(references, user)))]
}

/** `token` y todas las variables que dependen de él, en cualquier capa. */
export function dependentVariables(references: Map<string, string[]>, token: string): string[] {
  return [...new Set([token, ...directUsers(references, token).flatMap((user) => dependentVariables(references, user))])]
}

import { SEMANTIC_NAMES, STATES, type SemanticName } from './semantic'

const foreground = (name: string) => name.replace(/-fg$/, '-foreground')

/**
 * Variable de shadcn-vue → token semántico.
 * Se conservan los nombres de shadcn (`-foreground`) para no tocar sus componentes.
 */
export type Bridge = Record<string, SemanticName>

export const BRIDGE: Bridge = Object.fromEntries([
  ['background', 'surface'],
  ['foreground', 'surface-fg'],
  ['destructive', 'danger'],
  ['destructive-foreground', 'danger-fg'],
  ['destructive-subtle', 'danger-subtle'],
  ['destructive-subtle-foreground', 'danger-subtle-fg'],
  ...SEMANTIC_NAMES.filter(
    (name) =>
      !name.startsWith('surface') &&
      !name.startsWith('magic-gradient') &&
      !STATES.some((state) => state === 'danger' && name.startsWith(state)),
  ).map((name) => [foreground(name), name]),
])

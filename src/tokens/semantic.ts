import { parseColor, type Hsl } from './color'
import type { BuiltinScale, PrimitiveRef } from './primitives'

export const THEMES = ['light', 'dark'] as const
export type Theme = (typeof THEMES)[number]

export const STATES = ['info', 'success', 'warning', 'danger', 'magic'] as const
export type State = (typeof STATES)[number]

const STATE_SCALES: Record<State, BuiltinScale> = {
  info: 'sky',
  success: 'green',
  warning: 'yellow',
  danger: 'red',
  magic: 'violet',
}

/** [claro, oscuro] */
type Pair = [PrimitiveRef, PrimitiveRef]

function stateTokens<S extends State>(state: S) {
  const scale = STATE_SCALES[state]
  // El amarillo es claro: su texto sólido tiene que ser oscuro.
  const solid: Pair =
    state === 'warning' ? ['yellow-500', 'yellow-500'] : [`${scale}-700`, `${scale}-400`]
  const solidFg: Pair = state === 'warning' ? ['yellow-900', 'yellow-900'] : ['white', `${scale}-900`]

  return {
    [state]: solid,
    [`${state}-fg`]: solidFg,
    [`${state}-subtle`]: [`${scale}-100`, `${scale}-900`],
    [`${state}-subtle-fg`]: [`${scale}-800`, `${scale}-200`],
  } as Record<S | `${S}-fg` | `${S}-subtle` | `${S}-subtle-fg`, Pair>
}

/** El nombre sin sufijo es el fondo; `-fg` es el texto que va encima. */
const DEFINITIONS = {
  surface: ['white', 'grey-900'],
  'surface-fg': ['grey-900', 'grey-100'],
  card: ['white', 'grey-800'],
  'card-fg': ['grey-900', 'grey-100'],
  popover: ['white', 'grey-800'],
  'popover-fg': ['grey-900', 'grey-100'],
  primary: ['blue-600', 'blue-400'],
  'primary-fg': ['white', 'blue-900'],
  secondary: ['grey-100', 'grey-700'],
  'secondary-fg': ['grey-800', 'grey-100'],
  muted: ['grey-100', 'grey-800'],
  'muted-fg': ['grey-600', 'grey-300'],
  accent: ['grey-100', 'grey-700'],
  'accent-fg': ['grey-800', 'grey-100'],
  border: ['grey-200', 'grey-700'],
  input: ['grey-300', 'grey-600'],
  ring: ['blue-500', 'blue-400'],
  ...stateTokens('info'),
  ...stateTokens('success'),
  ...stateTokens('warning'),
  ...stateTokens('danger'),
  ...stateTokens('magic'),
  'chart-1': ['blue-500', 'blue-400'],
  'chart-2': ['green-500', 'green-400'],
  'chart-3': ['yellow-500', 'yellow-400'],
  'chart-4': ['violet-500', 'violet-400'],
  'chart-5': ['pink-500', 'pink-400'],
  sidebar: ['grey-100', 'grey-800'],
  'sidebar-fg': ['grey-800', 'grey-100'],
  'sidebar-primary': ['blue-600', 'blue-400'],
  'sidebar-primary-fg': ['white', 'blue-900'],
  'sidebar-accent': ['grey-200', 'grey-700'],
  'sidebar-accent-fg': ['grey-900', 'grey-100'],
  'sidebar-border': ['grey-200', 'grey-700'],
  'sidebar-ring': ['blue-500', 'blue-400'],
  'magic-gradient-from': ['violet-600', 'violet-400'],
  'magic-gradient-to': ['pink-600', 'pink-400'],
} satisfies Record<string, Pair>

export type SemanticName = keyof typeof DEFINITIONS
/** Un color escrito a mano en la semántica, sin pasar por las primitivas. */
export type LiteralColor = `#${string}`
export type SemanticValue = PrimitiveRef | LiteralColor
export type SemanticMapping = Record<SemanticName, SemanticValue>

export const isLiteralColor = (value: string): value is LiteralColor => /^#[0-9a-f]{6}$/i.test(value)

export const resolveSemantic = (primitives: Record<PrimitiveRef, Hsl>, value: SemanticValue): Hsl =>
  isLiteralColor(value) ? parseColor(value)! : primitives[value]!

export const SEMANTIC_NAMES = Object.keys(DEFINITIONS) as SemanticName[]

export function defaultSemantic(theme: Theme): SemanticMapping {
  const index = theme === 'light' ? 0 : 1
  return Object.fromEntries(SEMANTIC_NAMES.map((name) => [name, DEFINITIONS[name][index]])) as SemanticMapping
}

/** Pares fondo/texto sobre los que se comprueba el contraste. */
export const SEMANTIC_PAIRS = SEMANTIC_NAMES.flatMap((name) => {
  const fg = `${name}-fg`
  return SEMANTIC_NAMES.includes(fg as SemanticName) ? [[name, fg as SemanticName] as const] : []
})

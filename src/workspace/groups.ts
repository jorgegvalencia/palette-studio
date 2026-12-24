/** Cómo se reparten los tokens entre capas, categorías y grupos. */
import { BRIDGE } from '@/tokens/bridge'
import { STEPS } from '@/tokens/scale'
import { SEMANTIC_NAMES, STATES, type SemanticName } from '@/tokens/semantic'
import {
  FONT_STACKS, SYSTEM_BRIDGE, SYSTEM_NAMES, type SystemGroup, type SystemName, type SystemPrimitives,
} from '@/tokens/system'

export const SECTIONS = [
  { id: 'tokens', label: 'Tokens' },
  { id: 'map', label: 'Mapa' },
] as const
export type Section = (typeof SECTIONS)[number]['id']

export const LAYERS = [
  { id: 'primitives', label: 'Primitivas' },
  { id: 'semantic', label: 'Semánticas' },
  { id: 'bridge', label: 'Puente' },
] as const
export type Layer = (typeof LAYERS)[number]['id']

export const CATEGORIES = [
  { id: 'color', label: 'Color' },
  { id: 'type', label: 'Texto' },
  { id: 'space', label: 'Espacio' },
  { id: 'shape', label: 'Forma' },
] as const
export type Category = (typeof CATEGORIES)[number]['id']

export type Group = { id: string, title: string } & (
  | { kind: 'scale', scale: string }
  | { kind: 'system-primitive', group: SystemGroup }
  | { kind: 'color', names: SemanticName[], variables: string[] }
  | { kind: 'system', names: SystemName[], variables: string[] }
)

const PRIMITIVE_GROUPS: Record<Exclude<Category, 'color'>, [SystemGroup, string][]> = {
  type: [['font-family', 'Familias'], ['font-size', 'Tamaños'], ['font-weight', 'Pesos'], ['line-height', 'Interlineados']],
  space: [['space-unit', 'Unidad base'], ['space', 'Escala']],
  shape: [['radius', 'Radios'], ['shadow', 'Sombras']],
}

const isState = (name: string) => STATES.some((state) => name === state || name.startsWith(`${state}-`))

const COLOR_GROUPS: [string, string, (name: SemanticName) => boolean][] = [
  ['surfaces', 'Superficies', (name) => /^(surface|card|popover|muted)(-fg)?$/.test(name)],
  ['actions', 'Acciones', (name) => /^(primary|secondary|accent)(-fg)?$/.test(name)],
  ['borders', 'Bordes y foco', (name) => /^(border|input|ring)$/.test(name)],
  ['states', 'Estados', (name) => isState(name) && !name.includes('gradient')],
  ['gradient', 'Degradado magic', (name) => name.startsWith('magic-gradient')],
  ['charts', 'Gráficas', (name) => name.startsWith('chart-')],
  ['sidebar', 'Sidebar', (name) => name.startsWith('sidebar')],
]

const SYSTEM_GROUPS: Record<Exclude<Category, 'color'>, [string, string, RegExp][]> = {
  type: [['roles', 'Roles de texto', /^(text|leading)-/], ['weights', 'Pesos', /^weight-/], ['families', 'Familias', /^font-/]],
  space: [['named', 'Espacios con nombre', /^space-/]],
  shape: [['radius', 'Radio', /^radius$/], ['shadows', 'Sombras', /^shadow-/]],
}

/** Variables del puente que se alimentan de alguno de estos tokens semánticos. */
const systemVariables = (names: SystemName[]) =>
  Object.entries(SYSTEM_BRIDGE)
    // La unidad base no pasa por la capa semántica; se muestra junto a los espacios.
    .filter(([variable, value]) =>
      names.some((name) => value === `var(--brand-${name})`) || (variable === 'spacing' && names.includes('space-card')),
    )
    .map(([variable]) => variable)

/** Semánticas y puente comparten grupos; las primitivas tienen los suyos. */
export function groupsFor(layer: Layer, category: Category, scales: string[]): Group[] {
  if (layer === 'primitives') {
    if (category === 'color') return scales.map((scale) => ({ id: scale, title: scale, kind: 'scale', scale }))
    return PRIMITIVE_GROUPS[category].map(([group, title]) => ({ id: group, title, kind: 'system-primitive', group }))
  }

  if (category === 'color') {
    return COLOR_GROUPS.map(([id, title, match]) => {
      const names = SEMANTIC_NAMES.filter(match)
      // Se agrupa por el destino original para que las filas no salten al reasignarlas.
      const variables = Object.keys(BRIDGE).filter((variable) => names.includes(BRIDGE[variable]!))
      return { id, title, kind: 'color', names, variables }
    })
  }

  return SYSTEM_GROUPS[category].map(([id, title, pattern]) => {
    const names = SYSTEM_NAMES.filter((name) => pattern.test(name))
    return { id, title, kind: 'system', names, variables: systemVariables(names) }
  })
}

/** Variables CSS de los tokens que se editan en un grupo, según la capa. */
export function groupTokens(group: Group, layer: 'semantic' | 'bridge', primitives: SystemPrimitives): string[] {
  if (group.kind === 'scale') return STEPS.map((step) => `--p-${group.scale}-${step}`)
  if (group.kind === 'system-primitive') {
    const keys = Object.keys(group.group === 'font-family' ? FONT_STACKS : primitives[group.group])
    return keys.map((key) => `--p-${group.group}-${key}`)
  }
  if (layer === 'bridge') return group.variables.map((variable) => `--${variable}`)
  return group.names.map((name) => `--brand-${name}`)
}

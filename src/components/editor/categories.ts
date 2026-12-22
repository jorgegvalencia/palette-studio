import type { SystemGroup } from '@/tokens/system'

export const CATEGORIES = [
  { id: 'color', label: 'Color' },
  { id: 'type', label: 'Texto' },
  { id: 'space', label: 'Espacio' },
  { id: 'shape', label: 'Forma' },
] as const

export type Category = (typeof CATEGORIES)[number]['id']
export type SystemCategory = Exclude<Category, 'color'>

export const CATEGORY_GROUPS: Record<SystemCategory, SystemGroup[]> = {
  type: ['font-family', 'font-size', 'font-weight', 'line-height'],
  space: ['space-unit', 'space'],
  shape: ['radius', 'shadow'],
}

export const GROUP_LABELS: Record<SystemGroup, string> = {
  'font-family': 'Familias',
  'font-size': 'Tamaños',
  'font-weight': 'Pesos',
  'line-height': 'Interlineados',
  'space-unit': 'Unidad base (densidad de los componentes)',
  space: 'Escala de espaciado',
  radius: 'Radios',
  shadow: 'Sombras',
}

/** Variables del puente que pertenecen a cada categoría. */
export const BRIDGE_FILTER: Record<SystemCategory, RegExp> = {
  type: /^(font|heading|text)/,
  space: /^spacing/,
  shape: /^(radius|elevation)/,
}

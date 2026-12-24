import type { Hsl } from './color'
import { defaultScales, type BuiltinScale, type PrimitiveRef, type ScaleDefinition, type ScaleName } from './primitives'
import { defaultSemantic, type SemanticMapping, type SemanticName, type Theme } from './semantic'
import { defaultSystem, type Shadow, type SystemName, type SystemPrimitives, type SystemTokens } from './system'

/** Lo que un estilo cambia respecto a los valores por defecto. */
export interface Preset {
  id: string
  label: string
  description: string
  bases?: Partial<Record<BuiltinScale, Hsl>>
  /** [claro, oscuro] */
  semantic?: Partial<Record<SemanticName, [PrimitiveRef, PrimitiveRef]>>
  radius?: Partial<SystemPrimitives['radius']>
  /** Los cinco niveles de sombra, de menor a mayor. */
  shadows?: [Shadow, Shadow, Shadow, Shadow, Shadow]
  system?: Partial<Record<SystemName, string>>
}

export interface PresetTokens {
  scales: Record<ScaleName, ScaleDefinition>
  semantic: Record<Theme, SemanticMapping>
  system: SystemTokens
}

/** Sombra difusa: una sola capa amplia. */
const soft = (y: number, blur: number, alpha: number): Shadow =>
  ({ y1: y, blur1: blur, alpha1: alpha, y2: 1, blur2: 2, alpha2: 4 })

/** Sombra dura: desplazada y sin desenfoque. */
const hard = (y: number): Shadow => ({ y1: y, blur1: 0, alpha1: 100, y2: 0, blur2: 0, alpha2: 0 })

export const PRESETS: Preset[] = [
  {
    id: 'classic',
    label: 'Clásico',
    description: 'El punto de partida: azul, grises fríos y sombras en dos capas.',
  },
  {
    id: 'minimal',
    label: 'Minimalista',
    description: 'Monocromo, Geist, esquinas discretas y casi sin sombras.',
    bases: { grey: { h: 240, s: 4, l: 50 } },
    semantic: {
      primary: ['grey-900', 'grey-100'],
      'primary-fg': ['white', 'grey-900'],
      ring: ['grey-500', 'grey-400'],
      'sidebar-primary': ['grey-900', 'grey-100'],
      'sidebar-primary-fg': ['white', 'grey-900'],
      'sidebar-ring': ['grey-500', 'grey-400'],
      'chart-1': ['grey-800', 'grey-200'],
      'chart-2': ['grey-600', 'grey-300'],
      'chart-3': ['grey-500', 'grey-400'],
      'chart-4': ['grey-400', 'grey-500'],
      'chart-5': ['grey-300', 'grey-600'],
    },
    shadows: [soft(1, 2, 5), soft(1, 3, 6), soft(2, 8, 7), soft(4, 12, 8), soft(8, 24, 10)],
    system: { 'font-body': 'geist', 'font-heading': 'geist', radius: 'sm' },
  },
  {
    id: 'brutalist',
    label: 'Neobrutalista',
    description: 'Amarillo y rosa intensos, bordes negros, sin radios y sombras duras.',
    bases: {
      grey: { h: 40, s: 8, l: 50 },
      yellow: { h: 48, s: 96, l: 54 },
      pink: { h: 325, s: 90, l: 64 },
    },
    semantic: {
      surface: ['yellow-100', 'grey-900'],
      'surface-fg': ['black', 'white'],
      'card-fg': ['black', 'white'],
      'popover-fg': ['black', 'white'],
      primary: ['pink-500', 'pink-400'],
      'primary-fg': ['black', 'black'],
      secondary: ['yellow-500', 'yellow-400'],
      'secondary-fg': ['black', 'black'],
      accent: ['yellow-300', 'grey-700'],
      'accent-fg': ['black', 'white'],
      'muted-fg': ['grey-700', 'grey-300'],
      border: ['black', 'grey-100'],
      input: ['black', 'grey-100'],
      ring: ['black', 'yellow-400'],
      sidebar: ['white', 'grey-800'],
      'sidebar-primary': ['pink-500', 'pink-400'],
      'sidebar-primary-fg': ['black', 'black'],
      'sidebar-border': ['black', 'grey-100'],
      'sidebar-ring': ['black', 'yellow-400'],
      'chart-1': ['pink-500', 'pink-400'],
      'chart-2': ['yellow-500', 'yellow-400'],
    },
    shadows: [hard(2), hard(3), hard(4), hard(6), hard(8)],
    system: { 'font-body': 'space-grotesk', 'font-heading': 'space-grotesk', 'weight-emphasis': 'semibold', 'weight-strong': 'bold', radius: 'none' },
  },
  {
    id: 'soft',
    label: 'Suave',
    description: 'Violetas y rosas pastel, esquinas muy redondeadas y sombras difusas.',
    bases: {
      grey: { h: 255, s: 18, l: 54 },
      violet: { h: 255, s: 82, l: 66 },
      pink: { h: 330, s: 80, l: 64 },
    },
    semantic: {
      primary: ['violet-700', 'violet-300'],
      'primary-fg': ['white', 'violet-900'],
      secondary: ['violet-100', 'grey-700'],
      'secondary-fg': ['violet-800', 'violet-100'],
      accent: ['pink-100', 'grey-700'],
      'accent-fg': ['pink-800', 'pink-100'],
      ring: ['violet-400', 'violet-400'],
      'sidebar-primary': ['violet-700', 'violet-300'],
      'sidebar-primary-fg': ['white', 'violet-900'],
      'sidebar-ring': ['violet-400', 'violet-400'],
      'chart-1': ['violet-500', 'violet-400'],
      'chart-2': ['pink-400', 'pink-300'],
      'chart-4': ['blue-400', 'blue-300'],
    },
    radius: { xl: 20 },
    shadows: [soft(2, 8, 6), soft(4, 14, 8), soft(8, 24, 10), soft(12, 32, 12), soft(20, 48, 14)],
    system: { 'font-body': 'nunito', 'font-heading': 'nunito', radius: 'xl' },
  },
  {
    id: 'editorial',
    label: 'Editorial',
    description: 'Papel cálido, rojo de imprenta, titulares con serifa y diseño plano.',
    bases: {
      grey: { h: 34, s: 14, l: 46 },
      red: { h: 8, s: 68, l: 46 },
    },
    semantic: {
      surface: ['grey-100', 'grey-900'],
      primary: ['red-700', 'red-300'],
      'primary-fg': ['white', 'red-900'],
      secondary: ['grey-200', 'grey-700'],
      muted: ['grey-200', 'grey-800'],
      'muted-fg': ['grey-700', 'grey-300'],
      border: ['grey-300', 'grey-700'],
      input: ['grey-400', 'grey-600'],
      ring: ['red-500', 'red-400'],
      'sidebar-primary': ['red-700', 'red-300'],
      'sidebar-primary-fg': ['white', 'red-900'],
      'sidebar-ring': ['red-500', 'red-400'],
      'chart-1': ['red-600', 'red-400'],
    },
    radius: { sm: 2 },
    shadows: [soft(1, 1, 4), soft(1, 2, 6), soft(2, 4, 6), soft(3, 8, 8), soft(6, 16, 10)],
    system: {
      'font-heading': 'fraunces',
      'text-headline': '7',
      'text-display': '9',
      radius: 'sm',
    },
  },
  {
    id: 'terminal',
    label: 'Terminal',
    description: 'Monoespaciada y verde fósforo, pensado para herramientas de desarrollo.',
    bases: {
      grey: { h: 150, s: 8, l: 46 },
      green: { h: 142, s: 72, l: 42 },
    },
    semantic: {
      primary: ['green-700', 'green-400'],
      'primary-fg': ['white', 'green-900'],
      ring: ['green-600', 'green-400'],
      'sidebar-primary': ['green-700', 'green-400'],
      'sidebar-primary-fg': ['white', 'green-900'],
      'sidebar-ring': ['green-600', 'green-400'],
      'chart-1': ['green-600', 'green-400'],
      'chart-2': ['sky-600', 'sky-400'],
    },
    shadows: [soft(0, 0, 0), soft(1, 2, 8), soft(2, 4, 10), soft(4, 8, 12), soft(8, 16, 16)],
    system: { 'font-body': 'jetbrains-mono', 'font-heading': 'jetbrains-mono', radius: 'sm' },
  },
  {
    id: 'swiss',
    label: 'Suizo',
    description: 'Blanco, negro y un rojo vivo, sin radios ni sombras y con titulares grandes.',
    bases: {
      grey: { h: 0, s: 0, l: 48 },
      red: { h: 2, s: 85, l: 50 },
    },
    semantic: {
      'surface-fg': ['black', 'white'],
      primary: ['red-600', 'red-400'],
      'primary-fg': ['white', 'red-900'],
      secondary: ['grey-900', 'grey-100'],
      'secondary-fg': ['white', 'grey-900'],
      input: ['grey-900', 'grey-100'],
      ring: ['red-500', 'red-400'],
      'sidebar-primary': ['red-600', 'red-400'],
      'sidebar-primary-fg': ['white', 'red-900'],
      'sidebar-ring': ['red-500', 'red-400'],
      'chart-1': ['red-500', 'red-400'],
      'chart-2': ['grey-900', 'grey-100'],
      'chart-3': ['grey-500', 'grey-400'],
    },
    shadows: [soft(0, 0, 0), soft(0, 0, 0), soft(0, 0, 0), soft(0, 0, 0), soft(0, 0, 0)],
    system: { 'text-headline': '8', 'text-display': '10', radius: 'none' },
  },
  {
    id: 'organic',
    label: 'Orgánico',
    description: 'Verde oliva, terracota y crema, con esquinas amplias y sombras suaves.',
    bases: {
      grey: { h: 38, s: 16, l: 47 },
      green: { h: 82, s: 34, l: 40 },
      red: { h: 16, s: 60, l: 50 },
    },
    semantic: {
      surface: ['grey-100', 'grey-900'],
      primary: ['green-700', 'green-300'],
      'primary-fg': ['white', 'green-900'],
      secondary: ['grey-200', 'grey-700'],
      muted: ['grey-200', 'grey-800'],
      'muted-fg': ['grey-700', 'grey-300'],
      accent: ['red-100', 'grey-700'],
      'accent-fg': ['red-800', 'red-100'],
      border: ['grey-300', 'grey-700'],
      ring: ['green-500', 'green-400'],
      'sidebar-primary': ['green-700', 'green-300'],
      'sidebar-primary-fg': ['white', 'green-900'],
      'sidebar-ring': ['green-500', 'green-400'],
      'chart-1': ['green-600', 'green-400'],
      'chart-2': ['red-500', 'red-400'],
    },
    radius: { xl: 18 },
    shadows: [soft(1, 4, 6), soft(2, 8, 7), soft(4, 16, 8), soft(8, 24, 10), soft(14, 36, 12)],
    system: { 'font-body': 'plus-jakarta', 'font-heading': 'plus-jakarta', radius: 'xl' },
  },
  {
    id: 'luxury',
    label: 'Lujo oscuro',
    description: 'Negro y dorado, serifa de alto contraste y mucho aire. Pensado para el tema oscuro.',
    bases: {
      grey: { h: 40, s: 7, l: 46 },
      yellow: { h: 42, s: 58, l: 54 },
    },
    semantic: {
      surface: ['grey-100', 'black'],
      card: ['white', 'grey-900'],
      popover: ['white', 'grey-900'],
      primary: ['yellow-800', 'yellow-500'],
      'primary-fg': ['white', 'black'],
      'muted-fg': ['grey-700', 'grey-300'],
      border: ['grey-300', 'grey-800'],
      input: ['grey-400', 'grey-700'],
      ring: ['yellow-600', 'yellow-500'],
      sidebar: ['grey-100', 'grey-900'],
      'sidebar-primary': ['yellow-800', 'yellow-500'],
      'sidebar-primary-fg': ['white', 'black'],
      'sidebar-ring': ['yellow-600', 'yellow-500'],
      'chart-1': ['yellow-600', 'yellow-500'],
      'chart-2': ['grey-700', 'grey-300'],
    },
    shadows: [soft(1, 2, 8), soft(2, 6, 10), soft(4, 12, 12), soft(8, 24, 16), soft(16, 40, 20)],
    system: {
      'font-heading': 'playfair',
      'space-card': '6',
      'space-section': '8',
      radius: 'none',
    },
  },
]

/** Aplica el estilo sobre los valores por defecto. */
export function presetTokens(preset: Preset): PresetTokens {
  const scales = defaultScales()
  for (const [name, base] of Object.entries(preset.bases ?? {})) scales[name]!.base = { ...base }

  const semantic = { light: defaultSemantic('light'), dark: defaultSemantic('dark') }
  for (const [name, [light, dark]] of Object.entries(preset.semantic ?? {})) {
    semantic.light[name as SemanticName] = light
    semantic.dark[name as SemanticName] = dark
  }

  const system = defaultSystem()
  Object.assign(system.primitives.radius, preset.radius)
  preset.shadows?.forEach((shadow, index) => {
    (system.primitives.shadow as Record<number, Shadow>)[index + 1] = { ...shadow }
  })
  Object.assign(system.semantic, preset.system)

  return { scales, semantic, system }
}

import { BRIDGE, type Bridge } from '@/tokens/bridge'
import type { ColorFormat, Hsl } from '@/tokens/color'
import { defaultScales, resolvePrimitives, scaleNameError, type ScaleDefinition, type ScaleName } from '@/tokens/primitives'
import { STEPS } from '@/tokens/scale'
import { defaultSemantic, isLiteralColor, SEMANTIC_NAMES, THEMES, type SemanticMapping, type Theme } from '@/tokens/semantic'
import {
  defaultSystem, LIMITS, optionsFor, SHADOW_FIELDS, SYSTEM_NAMES, SYSTEM_SEMANTIC,
  type NumericGroup, type Shadow, type SystemTokens,
} from '@/tokens/system'

export const STORAGE_KEY = 'palette-studio:v1'

export interface PersistedState {
  scales: Record<ScaleName, ScaleDefinition>
  semantic: Record<Theme, SemanticMapping>
  bridge: Bridge
  system: SystemTokens
  format: ColorFormat
}

function defaultState(): PersistedState {
  return {
    scales: defaultScales(),
    semantic: { light: defaultSemantic('light'), dark: defaultSemantic('dark') },
    bridge: { ...BRIDGE },
    system: defaultSystem(),
    format: 'hsl',
  }
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const inRange = (value: unknown, max: number): value is number =>
  typeof value === 'number' && value >= 0 && value <= max

const isHsl = (value: unknown): value is Hsl =>
  isObject(value) && inRange(value.h, 360) && inRange(value.s, 100) && inRange(value.l, 100)

const toHsl = ({ h, s, l }: Hsl): Hsl => ({ h, s, l })

/** Nombres que ha cambiado la app: lo guardado con el antiguo se sigue recuperando. */
const RENAMED: Partial<Record<string, string>> = { surface: 'background', 'surface-fg': 'background-fg' }
const CURRENT: Partial<Record<string, string>> = { background: 'surface', 'background-fg': 'surface-fg' }

function restoreSystem(target: SystemTokens, data: unknown) {
  if (!isObject(data)) return
  const primitives = isObject(data.primitives) ? data.primitives : {}
  const mapping = isObject(data.semantic) ? data.semantic : {}

  for (const group of Object.keys(LIMITS) as NumericGroup[]) {
    const saved = primitives[group]
    const values = target.primitives[group] as Record<string, number>
    if (!isObject(saved)) continue
    for (const key of Object.keys(values)) {
      const value = saved[key]
      if (inRange(value, LIMITS[group].max) && value >= LIMITS[group].min) values[key] = value
    }
  }

  const savedShadows = isObject(primitives.shadow) ? primitives.shadow : {}
  for (const [level, shadow] of Object.entries(target.primitives.shadow as Record<string, Shadow>)) {
    const saved = savedShadows[level]
    if (!isObject(saved)) continue
    for (const { key, max } of SHADOW_FIELDS) {
      const value = saved[key]
      if (inRange(value, max)) shadow[key] = value
    }
  }

  for (const name of SYSTEM_NAMES) {
    const value = mapping[name]
    const options = optionsFor(SYSTEM_SEMANTIC[name].group, target.primitives)
    if (typeof value === 'string' && options.includes(value)) target.semantic[name] = value
  }
}

/** Parte de los valores por defecto y solo recupera lo que sigue siendo válido. */
export function restoreState(raw: string | null): PersistedState {
  const state = defaultState()
  let data: unknown
  try {
    data = JSON.parse(raw ?? 'null')
  } catch {
    return state
  }
  if (!isObject(data)) return state

  const { scales, semantic, bridge, system, format } = data

  for (const [name, scale] of Object.entries(isObject(scales) ? scales : {})) {
    if (!isObject(scale)) continue
    // Las que no son de serie las añadió el usuario: hace falta un nombre y una base válidos.
    if (!Object.hasOwn(state.scales, name)) {
      if (scaleNameError(name, state.scales) || !isHsl(scale.base)) continue
      state.scales[name] = { base: toHsl(scale.base), overrides: {} }
    }
    const target = state.scales[name]!
    if (isHsl(scale.base)) target.base = toHsl(scale.base)
    for (const step of STEPS) {
      const override = isObject(scale.overrides) ? scale.overrides[step] : undefined
      if (step !== 500 && isHsl(override)) target.overrides[step] = toHsl(override)
    }
  }

  const refs = resolvePrimitives(state.scales)
  for (const theme of THEMES) {
    const mapping = isObject(semantic) ? semantic[theme] : undefined
    if (!isObject(mapping)) continue
    for (const name of SEMANTIC_NAMES) {
      const target = mapping[name] ?? mapping[RENAMED[name] ?? '']
      if (typeof target === 'string' && (Object.hasOwn(refs, target) || isLiteralColor(target))) {
        state.semantic[theme][name] = target as SemanticMapping[typeof name]
      }
    }
  }

  if (isObject(bridge)) {
    for (const variable of Object.keys(BRIDGE)) {
      const saved = bridge[variable]
      const target = typeof saved === 'string' ? (CURRENT[saved] ?? saved) : saved
      const name = SEMANTIC_NAMES.find((candidate) => candidate === target)
      if (name) state.bridge[variable] = name
    }
  }

  restoreSystem(state.system, system)
  if (format === 'hsl' || format === 'hex') state.format = format

  return state
}

export function loadState(): PersistedState {
  try {
    return restoreState(localStorage.getItem(STORAGE_KEY))
  } catch {
    return defaultState()
  }
}

export function saveState(state: PersistedState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Sin almacenamiento disponible la app funciona igual, pero no recuerda la paleta.
  }
}

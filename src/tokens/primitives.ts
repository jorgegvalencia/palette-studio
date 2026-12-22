import type { Hsl } from './color'
import { generateScale, STEPS, type Step } from './scale'

export const SCALE_NAMES = ['grey', 'blue', 'sky', 'green', 'yellow', 'red', 'violet', 'pink'] as const
export type BuiltinScale = (typeof SCALE_NAMES)[number]
/** Las escalas de serie o cualquiera que haya añadido el usuario. */
export type ScaleName = string

export type PrimitiveRef = `${ScaleName}-${Step}` | 'white' | 'black'

export interface ScaleDefinition {
  base: Hsl
  /** Tonos retocados a mano; tienen prioridad sobre los generados. */
  overrides: Partial<Record<Step, Hsl>>
}

export const DEFAULT_BASES: Record<BuiltinScale, Hsl> = {
  grey: { h: 215, s: 16, l: 52 },
  blue: { h: 221, s: 76, l: 52 },
  sky: { h: 199, s: 85, l: 46 },
  green: { h: 145, s: 63, l: 40 },
  yellow: { h: 42, s: 92, l: 52 },
  red: { h: 358, s: 72, l: 52 },
  violet: { h: 262, s: 72, l: 58 },
  pink: { h: 328, s: 72, l: 54 },
}

export const isBuiltinScale = (name: string): name is BuiltinScale =>
  (SCALE_NAMES as readonly string[]).includes(name)

/** Por qué un nombre no vale para una escala nueva, o `null` si vale. */
export function scaleNameError(name: string, scales: Record<ScaleName, ScaleDefinition>): string | null {
  if (name.length > 24 || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name))
    return 'Usa minúsculas, números y guiones, empezando por una letra (máximo 24).'
  if (name === 'white' || name === 'black' || Object.hasOwn(scales, name))
    return 'Ya existe un color con ese nombre.'
  return null
}

export function defaultScales(): Record<ScaleName, ScaleDefinition> {
  return Object.fromEntries(
    SCALE_NAMES.map((name) => [name, { base: { ...DEFAULT_BASES[name] }, overrides: {} }]),
  )
}

export function resolvePrimitives(scales: Record<ScaleName, ScaleDefinition>): Record<PrimitiveRef, Hsl> {
  const result = {
    white: { h: 0, s: 0, l: 100 },
    black: { h: 0, s: 0, l: 0 },
  } as Record<PrimitiveRef, Hsl>

  for (const [name, { base, overrides }] of Object.entries(scales)) {
    const generated = generateScale(base)
    for (const step of STEPS) result[`${name}-${step}`] = overrides[step] ?? generated[step]
  }

  return result
}

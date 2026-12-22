import type { Hsl } from './color'

export const STEPS = [100, 200, 300, 400, 500, 600, 700, 800, 900] as const
export type Step = (typeof STEPS)[number]
export type Scale = Record<Step, Hsl>

/** Luminosidad de los extremos. El 500 es siempre el color base. */
const LIGHTEST = 96
const DARKEST = 14

/** Fracción del recorrido entre el 500 y el extremo que ocupa cada tono. */
const MIX: Record<Step, number> = {
  100: 1,
  200: 0.82,
  300: 0.6,
  400: 0.3,
  500: 0,
  600: 0.22,
  700: 0.45,
  800: 0.7,
  900: 1,
}

/** Tonos que el ojo percibe como más claros y más oscuros (Refactoring UI). */
const BRIGHT_HUES = [60, 180, 300]
const DARK_HUES = [0, 120, 240]
const MAX_HUE_SHIFT = 20
const MAX_SATURATION_BOOST = 12

/** Por debajo de esta saturación se trata como gris: sin rotar tono ni saturar. */
const GREY_SATURATION = 25

/** Acerca el tono al objetivo más próximo, sin pasarse. */
function rotateTowards(hue: number, targets: number[], amount: number): number {
  const deltas = targets.map((target) => ((target - hue + 540) % 360) - 180)
  const nearest = deltas.reduce((best, delta) => (Math.abs(delta) < Math.abs(best) ? delta : best))
  const shift = Math.sign(nearest) * Math.min(Math.abs(nearest), amount)
  return (hue + shift + 360) % 360
}

export function generateScale(base: Hsl): Scale {
  const isGrey = base.s < GREY_SATURATION

  const entries = STEPS.map((step) => {
    if (step === 500) return [step, { ...base }] as const

    const lighter = step < 500
    const mix = MIX[step]
    const end = lighter ? Math.max(LIGHTEST, base.l) : Math.min(DARKEST, base.l)
    const l = base.l + (end - base.l) * mix
    const s = isGrey ? base.s : Math.min(100, base.s + MAX_SATURATION_BOOST * mix)
    const h = isGrey ? base.h : rotateTowards(base.h, lighter ? BRIGHT_HUES : DARK_HUES, MAX_HUE_SHIFT * mix)

    return [step, { h, s, l }] as const
  })

  return Object.fromEntries(entries) as Scale
}

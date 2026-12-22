import { converter, formatHex, parse, wcagContrast } from 'culori'

/** h: 0–360, s y l: 0–100. */
export interface Hsl {
  h: number
  s: number
  l: number
}

export type ColorFormat = 'hsl' | 'hex' | 'oklch'

const toHsl = converter('hsl')
const toOklch = converter('oklch')

const round = (value: number, decimals = 0) => Number(value.toFixed(decimals))

const toCulori = ({ h, s, l }: Hsl) => ({ mode: 'hsl' as const, h, s: s / 100, l: l / 100 })

export function parseColor(input: string): Hsl | null {
  const parsed = parse(input.trim())
  if (!parsed) return null
  const { h = 0, s = 0, l } = toHsl(parsed)
  return { h: round(h, 1), s: round(s * 100, 1), l: round(l * 100, 1) }
}

export function formatColor(color: Hsl, format: ColorFormat = 'hsl'): string {
  if (format === 'hex') return formatHex(toCulori(color))
  if (format === 'oklch') {
    const { l, c, h = 0 } = toOklch(toCulori(color))
    return `oklch(${round(l, 3)} ${round(c, 3)} ${round(h, 1)})`
  }
  return `hsl(${round(color.h, 1)} ${round(color.s, 1)}% ${round(color.l, 1)}%)`
}

export function contrast(a: Hsl, b: Hsl): number {
  return wcagContrast(toCulori(a), toCulori(b))
}

import { describe, expect, it } from 'vitest'
import { contrast, formatColor, parseColor } from './color'
import { buildCss } from './css'
import { DEFAULT_BASES, defaultScales, resolvePrimitives, SCALE_NAMES, scaleNameError } from './primitives'
import { generateScale, STEPS } from './scale'
import { defaultSystem } from './system'
import { defaultSemantic, resolveSemantic, SEMANTIC_NAMES, SEMANTIC_PAIRS, THEMES } from './semantic'

const primitives = resolvePrimitives(defaultScales())
const semantic = { light: defaultSemantic('light'), dark: defaultSemantic('dark') }

describe('generateScale', () => {
  it.each(SCALE_NAMES)('%s: el 500 es la base y la luminosidad decrece', (name) => {
    const scale = generateScale(DEFAULT_BASES[name])
    expect(scale[500]).toEqual(DEFAULT_BASES[name])
    const lightness = STEPS.map((step) => scale[step].l)
    expect(lightness).toEqual([...lightness].sort((a, b) => b - a))
  })

  it('rota el tono como máximo 20° y satura los extremos', () => {
    const base = { h: 221, s: 76, l: 52 }
    const scale = generateScale(base)
    for (const step of STEPS) expect(Math.abs(scale[step].h - base.h)).toBeLessThanOrEqual(20)
    expect(scale[100].h).toBeLessThan(base.h) // hacia el cian (180)
    expect(scale[900].h).toBeGreaterThan(base.h) // hacia el azul (240)
    expect(scale[100].s).toBeGreaterThan(base.s)
  })

  it('no altera el tono ni la saturación de los grises', () => {
    const scale = generateScale(DEFAULT_BASES.grey)
    for (const step of STEPS) {
      expect(scale[step].h).toBe(DEFAULT_BASES.grey.h)
      expect(scale[step].s).toBe(DEFAULT_BASES.grey.s)
    }
  })
})

describe('color', () => {
  it('acepta HEX y HSL y vuelve a formatearlos', () => {
    expect(formatColor(parseColor('#2563eb')!, 'hex')).toBe('#2563eb')
    expect(formatColor(parseColor('hsl(221 76% 52%)')!)).toBe('hsl(221 76% 52%)')
    expect(formatColor(parseColor('#ffffff')!, 'oklch')).toBe('oklch(1 0 0)')
    expect(parseColor('no es un color')).toBeNull()
  })
})

describe('paleta por defecto', () => {
  const cases = THEMES.flatMap((theme) => SEMANTIC_PAIRS.map(([bg, fg]) => ({ theme, bg, fg })))

  it.each(cases)('$theme: $bg con $fg cumple 4,5:1', ({ theme, bg, fg }) => {
    const ratio = contrast(resolveSemantic(primitives, semantic[theme][bg]), resolveSemantic(primitives, semantic[theme][fg]))
    expect(ratio).toBeGreaterThanOrEqual(4.5)
  })
})

describe('degradado magic', () => {
  it.each(THEMES)('%s: el texto cumple 4,5:1 en ambos extremos', (theme) => {
    const fg = resolveSemantic(primitives, semantic[theme]['magic-fg'])
    for (const end of ['magic-gradient-from', 'magic-gradient-to'] as const) {
      expect(contrast(resolveSemantic(primitives, semantic[theme][end]), fg)).toBeGreaterThanOrEqual(4.5)
    }
  })
})

describe('buildCss', () => {
  const css = buildCss({ primitives, semantic, system: defaultSystem() })

  it('encadena puente, semánticas y primitivas', () => {
    expect(css).toContain('--p-blue-600: hsl(')
    expect(css).toContain('--brand-primary: var(--p-blue-600);')
    expect(css).toContain('--primary: var(--brand-primary);')
    expect(css).toContain('--primary-foreground: var(--brand-primary-fg);')
    expect(css).toContain('--foreground: var(--brand-surface-fg);')
    expect(css).toContain('--destructive: var(--brand-danger);')
  })

  it('declara todas las semánticas y no referencia variables inexistentes', () => {
    for (const name of SEMANTIC_NAMES) expect(css).toContain(`--brand-${name}:`)
    const declared = new Set([...css.matchAll(/^\s*(--[\w-]+):/gm)].map((match) => match[1]))
    const used = [...css.matchAll(/var\((--[\w-]+)\)/g)].map((match) => match[1])
    expect(used.filter((name) => !declared.has(name!))).toEqual([])
  })

  it('encadena los tokens que no son de color', () => {
    expect(css).toContain('--p-font-size-2: 0.875rem;')
    expect(css).toContain('--brand-text-label: var(--p-font-size-2);')
    expect(css).toContain('--text-sm: var(--brand-text-label);')
    expect(css).toContain('--radius: var(--brand-radius);')
    expect(css).toContain('--spacing: var(--p-space-unit-base);')
    expect(css).toContain('--p-shadow-1: 0 1px 3px hsl(0 0% 0% / 12%), 0 1px 2px hsl(0 0% 0% / 24%);')
  })

  it('cubre todas las variables de color de shadcn-vue', () => {
    const shadcn = [
      'background', 'foreground', 'card', 'card-foreground', 'popover', 'popover-foreground',
      'primary', 'primary-foreground', 'secondary', 'secondary-foreground', 'muted',
      'muted-foreground', 'accent', 'accent-foreground', 'destructive', 'border', 'input', 'ring',
      'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'sidebar', 'sidebar-foreground',
      'sidebar-primary', 'sidebar-primary-foreground', 'sidebar-accent',
      'sidebar-accent-foreground', 'sidebar-border', 'sidebar-ring',
    ]
    for (const name of shadcn) expect(css).toContain(`  --${name}: var(--brand-`)
  })
})

describe('colores añadidos', () => {
  it('generan sus tonos y llegan al CSS', () => {
    const scales = { ...defaultScales(), teal: { base: { h: 175, s: 80, l: 30 }, overrides: {} } }
    const resolved = resolvePrimitives(scales)
    expect(resolved['teal-500']).toEqual(scales.teal.base)
    expect(buildCss({ primitives: resolved, semantic, system: defaultSystem() })).toContain('--p-teal-900: hsl(')
  })

  it('valida el nombre', () => {
    const scales = defaultScales()
    expect(scaleNameError('teal-2', scales)).toBeNull()
    expect(scaleNameError('constructor', scales)).toBeNull()
    for (const name of ['', 'Teal', '2teal', 'teal-', 'blue', 'white', '__proto__'])
      expect(scaleNameError(name, scales)).not.toBeNull()
  })
})

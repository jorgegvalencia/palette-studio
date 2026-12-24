/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { exportCatalog } from '@/workspace/exportCatalog'
import { buildExportCss, extractBlock } from './export'
import { defaultScales, resolvePrimitives } from './primitives'
import { defaultSemantic } from './semantic'
import { defaultSystem } from './system'

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')
const sheets = { app: read('../style.css'), variants: read('../shadcn-variants.css') }
const tokens = () => ({
  primitives: resolvePrimitives(defaultScales()),
  semantic: { light: defaultSemantic('light'), dark: defaultSemantic('dark') },
  system: defaultSystem(),
})

describe('buildExportCss', () => {
  const css = buildExportCss(tokens(), 'hsl', sheets)

  it('incluye las tres capas, @theme inline y las variantes de shadcn', () => {
    expect(css).toContain('--p-blue-600: hsl(')
    expect(css).toContain('--brand-primary: var(--p-')
    expect(css).toContain('--primary: var(--brand-primary);')
    expect(css).toContain('.dark {')
    expect(css).toContain('@theme inline {')
    expect(css).toContain('--color-info-subtle: var(--info-subtle);')
    expect(css).toContain('@custom-variant data-horizontal')
  })

  it('no arrastra lo que es propio de la app', () => {
    expect(css).not.toContain('editor-chrome')
    expect(css).not.toContain('--page-gutter')
    expect(css).not.toContain('shadcn-vue/tailwind.css')
  })

  it.each([
    ['hex', /--p-blue-600: #[0-9a-f]{6};/],
    ['oklch', /--p-blue-600: oklch\([\d. ]+\);/],
  ] as const)('escribe los colores en %s', (format, expected) => {
    expect(buildExportCss(tokens(), format, sheets)).toMatch(expected)
  })

  it('genera clases de Tailwind solo para los colores añadidos', () => {
    expect(css).not.toContain('--color-blue-600')
    const custom = tokens()
    custom.primitives = resolvePrimitives({ ...defaultScales(), teal: { base: { h: 175, s: 70, l: 40 }, overrides: {} } })
    const output = buildExportCss(custom, 'hsl', sheets)
    expect(output).toContain('--color-teal-500: var(--p-teal-500);')
    expect(output).not.toContain('--color-blue-600')
    const partial = buildExportCss(custom, 'hsl', sheets, ['--p-teal-500'])
    expect(partial).toContain('--color-teal-500')
    expect(partial).not.toContain('--color-teal-600')
  })

  it('escribe los colores libres en el formato elegido, sin arrastrar primitivas', () => {
    const custom = tokens()
    custom.semantic.light.primary = '#ff0000'
    expect(buildExportCss(custom, 'hsl', sheets)).toContain('--brand-primary: hsl(0 100% 50%);')
    custom.semantic.dark.primary = '#00ff00'
    const partial = buildExportCss(custom, 'hex', sheets, ['--brand-primary'])
    expect(partial).toContain('--brand-primary: #ff0000;')
    expect(partial).toContain('--brand-primary: #00ff00;')
    expect(partial).toContain('--primary: var(--brand-primary);')
    expect(partial).not.toContain('--p-blue-600')
  })

  it('solo importa Inter si alguna fuente la usa', () => {
    expect(css).toContain('family=Inter')
    const other = tokens()
    other.system.semantic['font-body'] = 'serif'
    other.system.semantic['font-heading'] = 'system'
    expect(buildExportCss(other, 'hsl', sheets)).not.toContain('family=Inter')
  })
})

describe('exportación parcial', () => {
  const catalog = exportCatalog(Object.keys(defaultScales()), defaultSystem().primitives)
  const all = catalog.flatMap((category) => category.groups.flatMap((group) => group.items.flatMap((item) => item.variables)))
  const partial = (...selected: string[]) => buildExportCss(tokens(), 'hsl', sheets, selected)

  it('con todo marcado sale lo mismo que sin selección', () => {
    expect(buildExportCss(tokens(), 'hsl', sheets, all)).toBe(buildExportCss(tokens(), 'hsl', sheets))
  })

  it('una semántica arrastra sus primitivas de ambos temas y su puente', () => {
    const css = partial('--brand-primary')
    const { light, dark } = tokens().semantic
    expect(css).toContain(`--p-${light.primary}: `)
    expect(css).toContain(`--p-${dark.primary}: `)
    expect(css).toContain('--primary: var(--brand-primary);')
    expect(css).toContain('--color-primary: var(--primary);')
    expect(css).not.toContain('--brand-secondary')
    expect(css).not.toContain('--color-secondary')
    expect(css).not.toContain('@layer base')
    expect(css).not.toContain('family=Inter')
  })

  it('las primitivas solas no arrastran semánticas ni puente', () => {
    const css = partial('--p-blue-600')
    expect(css).toContain('--p-blue-600: ')
    expect(css).not.toContain('--brand-')
    expect(css).not.toContain('--primary')
  })

  it('el degradado necesita sus dos extremos', () => {
    expect(partial('--brand-magic-gradient-from')).not.toContain('--magic-gradient:')
    expect(partial('--brand-magic-gradient-from', '--brand-magic-gradient-to')).toContain('--magic-gradient:')
  })
})

describe('extractBlock', () => {
  it('respeta las llaves anidadas', () => {
    expect(extractBlock('a { b { c: 1; } } d {}', 'a')).toBe('a { b { c: 1; } }')
  })
})

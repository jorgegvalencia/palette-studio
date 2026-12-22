/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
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

  it('solo importa Inter si alguna fuente la usa', () => {
    expect(css).toContain('family=Inter')
    const other = tokens()
    other.system.semantic['font-body'] = 'serif'
    other.system.semantic['font-heading'] = 'system'
    expect(buildExportCss(other, 'hsl', sheets)).not.toContain('family=Inter')
  })
})

describe('extractBlock', () => {
  it('respeta las llaves anidadas', () => {
    expect(extractBlock('a { b { c: 1; } } d {}', 'a')).toBe('a { b { c: 1; } }')
  })
})

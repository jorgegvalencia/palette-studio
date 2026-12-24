/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { GOOGLE_FONTS, googleFontsImport } from './fonts'

// Vitest vacía los CSS importados, también con ?raw.
const appCss = readFileSync(new URL('../style.css', import.meta.url), 'utf8')

describe('fuentes', () => {
  it('la app carga todas las familias de Google Fonts', () => {
    expect(appCss).toContain(googleFontsImport(Object.keys(GOOGLE_FONTS)))
  })

  it('importa cada familia una vez y ninguna del sistema', () => {
    const css = googleFontsImport(['space-grotesk', 'space-grotesk', 'mono'])
    expect(css.match(/family=/g)).toHaveLength(1)
    expect(css).toContain('family=Space+Grotesk:')
    expect(googleFontsImport(['system', 'serif'])).toBe('')
  })
})

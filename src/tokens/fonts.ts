const sans = 'ui-sans-serif, system-ui, sans-serif'
const serif = "ui-serif, Georgia, 'Times New Roman', serif"
const mono = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'

export const FONT_STACKS = {
  inter: `'Inter', ${sans}`,
  geist: `'Geist', ${sans}`,
  'plus-jakarta': `'Plus Jakarta Sans', ${sans}`,
  'space-grotesk': `'Space Grotesk', ${sans}`,
  nunito: `'Nunito', ${sans}`,
  fraunces: `'Fraunces', ${serif}`,
  playfair: `'Playfair Display', ${serif}`,
  'jetbrains-mono': `'JetBrains Mono', ${mono}`,
  system: sans,
  serif,
  mono,
}

export type FontKey = keyof typeof FONT_STACKS

/** Las que hay que descargar; el resto ya están en el sistema. */
export const GOOGLE_FONTS: Partial<Record<FontKey, string>> = {
  inter: 'Inter',
  geist: 'Geist',
  'plus-jakarta': 'Plus Jakarta Sans',
  'space-grotesk': 'Space Grotesk',
  nunito: 'Nunito',
  fraunces: 'Fraunces',
  playfair: 'Playfair Display',
  'jetbrains-mono': 'JetBrains Mono',
}

/** `@import` de las familias indicadas, o cadena vacía si ninguna es de Google Fonts. */
export function googleFontsImport(keys: Iterable<string>): string {
  const families = [...new Set(keys)].flatMap((key) => {
    const family = GOOGLE_FONTS[key as FontKey]
    return family ? [`family=${family.replaceAll(' ', '+')}:wght@400;500;600;700`] : []
  })
  return families.length
    ? `@import url('https://fonts.googleapis.com/css2?${families.join('&')}&display=swap');`
    : ''
}

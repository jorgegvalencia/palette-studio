/** CSS completo para pegar como hoja principal de un proyecto shadcn-vue. */
import type { ColorFormat } from './color'
import { buildCss, type TokenSet } from './css'
import { FONT_STACKS } from './system'

const INTER_IMPORT = "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');"

/** Extrae de una hoja de estilos el bloque de primer nivel que empieza por `header`. */
export function extractBlock(css: string, header: string): string {
  const start = css.indexOf(`${header} {`)
  if (start === -1) throw new Error(`Falta el bloque ${header}`)
  let depth = 0
  for (let i = css.indexOf('{', start); i < css.length; i++) {
    if (css[i] === '{') depth++
    else if (css[i] === '}' && --depth === 0) return css.slice(start, i + 1)
  }
  throw new Error(`Bloque sin cerrar: ${header}`)
}

const BASE_LAYER = `@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}`

export interface AppStylesheets {
  /** `style.css`: de aquí sale el `@theme inline`. */
  app: string
  /** `shadcn-variants.css`: `shadcn-vue init` no lo añade y sin él fallan tabs y switches. */
  variants: string
}

/** Parte de las hojas de la app para que lo exportado no se desvíe de lo que se ve. */
export function buildExportCss(tokens: TokenSet, format: ColorFormat, sheets: AppStylesheets): string {
  const usesInter = (['font-body', 'font-heading'] as const).some(
    (name) => FONT_STACKS[tokens.system.semantic[name] as keyof typeof FONT_STACKS] === FONT_STACKS.inter,
  )
  const imports = [
    ...(usesInter ? [INTER_IMPORT] : []),
    '@import "tailwindcss";',
    '@import "tw-animate-css";',
  ]

  return `${[
    '/* Generado con Palette Studio. */',
    imports.join('\n'),
    '@custom-variant dark (&:is(.dark *));',
    buildCss(tokens, format),
    extractBlock(sheets.app, '@theme inline'),
    '.dark {\n  color-scheme: dark;\n}',
    BASE_LAYER,
    sheets.variants.trim(),
  ].join('\n\n')}\n`
}

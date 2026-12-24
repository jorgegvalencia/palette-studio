/** CSS completo para pegar como hoja principal de un proyecto shadcn-vue. */
import { BRIDGE } from './bridge'
import type { ColorFormat } from './color'
import { buildCss, type TokenSet } from './css'
import { isBuiltinScale } from './primitives'
import { includedVariables } from './selection'
import { FONT_STACKS, SYSTEM_BRIDGE } from './system'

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

/** Con una exportación parcial no se puede `@apply` una utilidad cuyo color no existe. */
function baseLayer(has: (variable: string) => boolean) {
  const rule = (selector: string, utilities: [string, string][]) => {
    const list = utilities.filter(([variable]) => has(variable)).map(([, utility]) => utility)
    return list.length ? `  ${selector} {\n    @apply ${list.join(' ')};\n  }` : ''
  }
  const rules = [
    rule('*', [['--border', 'border-border'], ['--ring', 'outline-ring/50']]),
    rule('body', [['--background', 'bg-background'], ['--foreground', 'text-foreground']]),
  ].filter(Boolean)
  return rules.length ? `@layer base {\n${rules.join('\n')}\n}` : ''
}

/** Quita del `@theme` lo que apunta a una variable que no se exporta. */
function pruneTheme(theme: string, all: ReadonlySet<string>, has: (variable: string) => boolean) {
  return theme
    .split('\n')
    .filter((line) => [...line.matchAll(/var\((--[\w-]+)/g)].every(([, name]) => !all.has(name!) || has(name!)))
    .join('\n')
}

/**
 * Clases de Tailwind (`bg-teal-500`, `text-teal-500`…) para los colores añadidos por el usuario.
 * Las escalas de serie no se declaran: pisarían las de Tailwind con el mismo nombre.
 */
function customColorTheme(tokens: TokenSet, has: (variable: string) => boolean) {
  const lines = Object.keys(tokens.primitives)
    .filter((ref) => ref !== 'white' && ref !== 'black' && !isBuiltinScale(ref.replace(/-\d+$/, '')))
    .filter((ref) => has(`--p-${ref}`))
    .map((ref) => `  --color-${ref}: var(--p-${ref});`)
  return lines.length ? `/* Colores personalizados */\n@theme inline {\n${lines.join('\n')}\n}` : ''
}

export interface AppStylesheets {
  /** `style.css`: de aquí sale el `@theme inline`. */
  app: string
  /** `shadcn-variants.css`: `shadcn-vue init` no lo añade y sin él fallan tabs y switches. */
  variants: string
}

/**
 * Parte de las hojas de la app para que lo exportado no se desvíe de lo que se ve.
 * `selected` son los tokens elegidos (`--p-*`, `--brand-*`); sin él se exporta todo.
 */
export function buildExportCss(
  tokens: TokenSet,
  format: ColorFormat,
  sheets: AppStylesheets,
  selected?: Iterable<string>,
): string {
  const included = selected ? includedVariables(tokens, selected) : undefined
  const has = (variable: string) => !included || included.has(variable)
  const bridgeVariables = new Set(
    [...Object.keys(tokens.bridge ?? BRIDGE), ...Object.keys(SYSTEM_BRIDGE), 'magic-gradient'].map((name) => `--${name}`),
  )
  const usesInter = (['font-body', 'font-heading'] as const).some(
    (name) =>
      has(`--brand-${name}`) &&
      FONT_STACKS[tokens.system.semantic[name] as keyof typeof FONT_STACKS] === FONT_STACKS.inter,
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
    buildCss(tokens, format, included),
    pruneTheme(extractBlock(sheets.app, '@theme inline'), bridgeVariables, has),
    customColorTheme(tokens, has),
    '.dark {\n  color-scheme: dark;\n}',
    baseLayer(has),
    sheets.variants.trim(),
  ].filter(Boolean).join('\n\n')}\n`
}

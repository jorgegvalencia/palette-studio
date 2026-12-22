/** Tokens que no son de color: tipografía, espaciado, radios y sombras. */

export interface Shadow {
  /** Sombra amplia y suave: simula la luz directa. */
  y1: number
  blur1: number
  alpha1: number
  /** Sombra corta y definida: simula la luz ambiente. */
  y2: number
  blur2: number
  alpha2: number
}

export const FONT_STACKS = {
  inter: "'Inter', ui-sans-serif, system-ui, sans-serif",
  system: 'ui-sans-serif, system-ui, sans-serif',
  serif: "ui-serif, Georgia, 'Times New Roman', serif",
  mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
}

const shadow = (y1: number, blur1: number, alpha1: number, y2: number, blur2: number, alpha2: number): Shadow =>
  ({ y1, blur1, alpha1, y2, blur2, alpha2 })

/** Escalas elegidas a mano, no lineales (Refactoring UI). Medidas en px. */
export function defaultSystemPrimitives() {
  return {
    'font-size': { 1: 12, 2: 14, 3: 16, 4: 18, 5: 20, 6: 24, 7: 30, 8: 36, 9: 48, 10: 60, 11: 72 },
    'font-weight': { regular: 400, medium: 500, semibold: 600, bold: 700 },
    'line-height': { tight: 1.15, snug: 1.35, normal: 1.5, relaxed: 1.65 },
    'space-unit': { base: 4 },
    space: { 1: 4, 2: 8, 3: 12, 4: 16, 5: 24, 6: 32, 7: 48, 8: 64, 9: 96, 10: 128 },
    radius: { none: 0, sm: 4, md: 6, lg: 10, xl: 16 },
    shadow: {
      1: shadow(1, 3, 12, 1, 2, 24),
      2: shadow(3, 6, 15, 2, 4, 12),
      3: shadow(10, 20, 15, 3, 6, 10),
      4: shadow(15, 25, 15, 5, 10, 5),
      5: shadow(20, 40, 20, 8, 16, 6),
    },
  }
}

export type SystemPrimitives = ReturnType<typeof defaultSystemPrimitives>
export type NumericGroup = Exclude<keyof SystemPrimitives, 'shadow'>
export type SystemGroup = keyof SystemPrimitives | 'font-family'

/** Límites de cada valor editable. */
export const LIMITS: Record<NumericGroup, { min: number, max: number, step: number, unit: string }> = {
  'font-size': { min: 8, max: 128, step: 1, unit: 'px' },
  'font-weight': { min: 100, max: 900, step: 100, unit: '' },
  'line-height': { min: 0.8, max: 2.5, step: 0.05, unit: '' },
  'space-unit': { min: 2, max: 8, step: 0.25, unit: 'px' },
  space: { min: 0, max: 256, step: 1, unit: 'px' },
  radius: { min: 0, max: 48, step: 1, unit: 'px' },
}

export const SHADOW_FIELDS: { key: keyof Shadow, label: string, min: number, max: number }[] = [
  { key: 'y1', label: 'Y 1', min: 0, max: 100 },
  { key: 'blur1', label: 'Blur 1', min: 0, max: 100 },
  { key: 'alpha1', label: '% 1', min: 0, max: 100 },
  { key: 'y2', label: 'Y 2', min: 0, max: 100 },
  { key: 'blur2', label: 'Blur 2', min: 0, max: 100 },
  { key: 'alpha2', label: '% 2', min: 0, max: 100 },
]

const semantic = (group: SystemGroup, value: string) => ({ group, value })

export const SYSTEM_SEMANTIC = {
  'font-body': semantic('font-family', 'inter'),
  'font-heading': semantic('font-family', 'inter'),
  'text-caption': semantic('font-size', '1'),
  'text-label': semantic('font-size', '2'),
  'text-body': semantic('font-size', '3'),
  'text-title': semantic('font-size', '4'),
  'text-heading': semantic('font-size', '5'),
  'text-headline': semantic('font-size', '6'),
  'text-display': semantic('font-size', '8'),
  'leading-caption': semantic('line-height', 'normal'),
  'leading-label': semantic('line-height', 'normal'),
  'leading-body': semantic('line-height', 'normal'),
  'leading-title': semantic('line-height', 'snug'),
  'leading-heading': semantic('line-height', 'snug'),
  'leading-headline': semantic('line-height', 'snug'),
  'leading-display': semantic('line-height', 'tight'),
  'weight-regular': semantic('font-weight', 'regular'),
  'weight-emphasis': semantic('font-weight', 'medium'),
  'weight-strong': semantic('font-weight', 'semibold'),
  'weight-bold': semantic('font-weight', 'bold'),
  'space-inline': semantic('space', '3'),
  'space-field': semantic('space', '4'),
  'space-card': semantic('space', '5'),
  'space-section': semantic('space', '7'),
  radius: semantic('radius', 'lg'),
  'shadow-xs': semantic('shadow', '1'),
  'shadow-sm': semantic('shadow', '2'),
  'shadow-md': semantic('shadow', '3'),
  'shadow-lg': semantic('shadow', '4'),
  'shadow-xl': semantic('shadow', '5'),
}

export type SystemName = keyof typeof SYSTEM_SEMANTIC
export const SYSTEM_NAMES = Object.keys(SYSTEM_SEMANTIC) as SystemName[]

export interface SystemTokens {
  primitives: SystemPrimitives
  semantic: Record<SystemName, string>
}

export function defaultSystem(): SystemTokens {
  return {
    primitives: defaultSystemPrimitives(),
    semantic: Object.fromEntries(SYSTEM_NAMES.map((name) => [name, SYSTEM_SEMANTIC[name].value])) as Record<SystemName, string>,
  }
}

/** Claves de primitivas a las que puede apuntar un token semántico. */
export function optionsFor(group: SystemGroup, primitives: SystemPrimitives): string[] {
  return Object.keys(group === 'font-family' ? FONT_STACKS : primitives[group])
}

const TEXT_ROLES = {
  xs: 'caption',
  sm: 'label',
  base: 'body',
  lg: 'title',
  xl: 'heading',
  '2xl': 'headline',
  '4xl': 'display',
}

/** Variable que lee Tailwind/shadcn-vue → valor que la alimenta. */
export const SYSTEM_BRIDGE: Record<string, string> = {
  'font-sans': 'var(--brand-font-body)',
  'heading-font': 'var(--brand-font-heading)',
  ...Object.fromEntries(
    Object.entries(TEXT_ROLES).flatMap(([size, role]) => [
      [`text-${size}`, `var(--brand-text-${role})`],
      [`text-${size}--line-height`, `var(--brand-leading-${role})`],
    ]),
  ),
  'font-weight-normal': 'var(--brand-weight-regular)',
  'font-weight-medium': 'var(--brand-weight-emphasis)',
  'font-weight-semibold': 'var(--brand-weight-strong)',
  'font-weight-bold': 'var(--brand-weight-bold)',
  spacing: 'var(--p-space-unit-base)',
  'spacing-inline': 'var(--brand-space-inline)',
  'spacing-field': 'var(--brand-space-field)',
  'spacing-card': 'var(--brand-space-card)',
  'spacing-section': 'var(--brand-space-section)',
  radius: 'var(--brand-radius)',
  'elevation-xs': 'var(--brand-shadow-xs)',
  'elevation-sm': 'var(--brand-shadow-sm)',
  'elevation-md': 'var(--brand-shadow-md)',
  'elevation-lg': 'var(--brand-shadow-lg)',
  'elevation-xl': 'var(--brand-shadow-xl)',
}

const rem = (px: number) => `${Number((px / 16).toFixed(4))}rem`

export const formatShadow = ({ y1, blur1, alpha1, y2, blur2, alpha2 }: Shadow) =>
  `0 ${y1}px ${blur1}px hsl(0 0% 0% / ${alpha1}%), 0 ${y2}px ${blur2}px hsl(0 0% 0% / ${alpha2}%)`

export function formatPrimitive(group: NumericGroup, value: number): string {
  return LIMITS[group].unit === 'px' ? rem(value) : String(value)
}

/** Declaraciones de las capas primitiva y semántica. */
export function systemLines({ primitives, semantic: mapping }: SystemTokens) {
  const primitiveLines = [
    ...Object.entries(FONT_STACKS).map(([key, stack]) => `--p-font-family-${key}: ${stack};`),
    ...(Object.keys(LIMITS) as NumericGroup[]).flatMap((group) =>
      Object.entries(primitives[group]).map(
        ([key, value]) => `--p-${group}-${key}: ${formatPrimitive(group, value)};`,
      ),
    ),
    ...Object.entries(primitives.shadow).map(([key, value]) => `--p-shadow-${key}: ${formatShadow(value)};`),
  ]
  const semanticLines = SYSTEM_NAMES.map(
    (name) => `--brand-${name}: var(--p-${SYSTEM_SEMANTIC[name].group}-${mapping[name]});`,
  )
  return { primitiveLines, semanticLines }
}

import { STATES, type SemanticName } from '@/tokens/semantic'

const GROUPS: { title: string, match: (name: string) => boolean }[] = [
  { title: 'Superficies', match: (name) => /^(surface|card|popover|muted)(-fg)?$/.test(name) },
  { title: 'Acciones y bordes', match: (name) => /^(primary|secondary|accent)(-fg)?$|^(border|input|ring)$/.test(name) },
  { title: 'Estados', match: (name) => STATES.some((state) => name === state || name.startsWith(`${state}-`)) && !name.includes('gradient') },
  { title: 'Degradado magic', match: (name) => name.startsWith('magic-gradient') },
  { title: 'Gráficas', match: (name) => name.startsWith('chart-') },
  { title: 'Sidebar', match: (name) => name.startsWith('sidebar') },
]

/** Agrupa nombres para que las listas largas se puedan recorrer. */
export function groupBy<T>(items: T[], semanticName: (item: T) => SemanticName) {
  return GROUPS.map(({ title, match }) => ({
    title,
    items: items.filter((item) => match(semanticName(item))),
  }))
}

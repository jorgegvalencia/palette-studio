/** Buscador de variables: dónde vive cada una dentro del panel. */
import { fuzzyScore } from '@/lib/fuzzy'
import type { SystemPrimitives } from '@/tokens/system'
import { CATEGORIES, groupsFor, groupTokens, LAYERS, type Category, type Layer } from './groups'

export interface TokenEntry {
  token: string
  layer: Layer
  category: Category
  group: string
  /** «Capa · Categoría · Grupo». */
  path: string
}

export function tokenIndex(scales: string[], primitives: SystemPrimitives): TokenEntry[] {
  return LAYERS.flatMap((layer) =>
    CATEGORIES.flatMap((category) =>
      groupsFor(layer.id, category.id, scales).flatMap((group) =>
        groupTokens(group, layer.id === 'bridge' ? 'bridge' : 'semantic', primitives).map((token) => ({
          token,
          layer: layer.id,
          category: category.id,
          group: group.id,
          path: `${layer.label} · ${category.label} · ${group.title}`,
        })),
      ),
    ),
  )
}

/** Primero las que contienen todas las palabras; solo si no hay ninguna, búsqueda aproximada. */
export function searchTokens(entries: TokenEntry[], query: string): TokenEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return []

  const exact = entries.filter((entry) => words.every((word) => entry.token.includes(word)))
  if (exact.length) return exact

  return entries
    .map((entry) => ({ entry, score: fuzzyScore(query, entry.token) }))
    .filter((match): match is { entry: TokenEntry, score: number } => match.score !== null && match.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((match) => match.entry)
}

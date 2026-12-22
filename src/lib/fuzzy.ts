/** Puntúa `text` contra `query` (letras en orden, no necesariamente seguidas); `null` si no encaja. */
export function fuzzyScore(query: string, text: string): number | null {
  const needle = query.toLowerCase().replace(/\s+/g, '')
  const haystack = text.toLowerCase()
  if (!needle) return 0

  // Se prueba a empezar en cada aparición de la primera letra y se queda la mejor.
  let best: number | null = null
  for (let start = haystack.indexOf(needle[0]!); start !== -1; start = haystack.indexOf(needle[0]!, start + 1)) {
    let score = 0
    let previous = -1
    let from = start
    for (const letter of needle) {
      const index = haystack.indexOf(letter, from)
      if (index === -1) return best
      const wordStart = index === 0 || haystack[index - 1] === '-'
      score += 1 + (wordStart ? 8 : 0) + (index === previous + 1 && previous !== -1 ? 5 : 0)
      if (previous !== -1) score -= Math.min(index - previous - 1, 5)
      previous = index
      from = index + 1
    }
    // A igualdad, antes el nombre más corto.
    score -= haystack.length / 100
    if (best === null || score > best) best = score
  }
  return best
}

export function fuzzyFilter<T extends string>(query: string, items: readonly T[]): T[] {
  return items
    .map((item) => ({ item, score: fuzzyScore(query, item) }))
    .filter((match): match is { item: T, score: number } => match.score !== null)
    .sort((a, b) => b.score - a.score)
    .map((match) => match.item)
}

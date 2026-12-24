import { describe, expect, it } from 'vitest'
import { BRIDGE } from '@/tokens/bridge'
import { tokenReferences } from '@/tokens/dependencies'
import { defaultScales } from '@/tokens/primitives'
import { defaultSemantic } from '@/tokens/semantic'
import { defaultSystem } from '@/tokens/system'
import { buildGraph, chainOf } from './graph'
import { CATEGORIES } from './groups'

const system = defaultSystem()
const references = tokenReferences({ semantic: defaultSemantic('light'), bridge: BRIDGE, system: system.semantic })
const graph = (id: (typeof CATEGORIES)[number]['id']) =>
  buildGraph(id, references, Object.keys(defaultScales()), system.primitives)

describe('mapa de tokens', () => {
  it.each(CATEGORIES.map(({ id }) => id))('en %s, toda flecha une dos nodos y ningún nodo pisa a otro', (id) => {
    const { nodes, edges, rows } = graph(id)
    const ids = new Set(nodes.map((node) => node.id))
    expect(edges.filter(([from, to]) => !ids.has(from) || !ids.has(to))).toEqual([])
    for (const layer of [0, 1, 2]) {
      const sorted = nodes.filter((node) => node.layer === layer).map((node) => node.row).sort((a, b) => a - b)
      expect(sorted.every((row, i) => i === 0 || row - sorted[i - 1]! >= 1)).toBe(true)
      expect(sorted.every((row) => row >= 0 && row < rows)).toBe(true)
    }
  })

  it('una semántica con color libre se queda sin flecha desde las primitivas', () => {
    const semantic = { ...defaultSemantic('light'), primary: '#3b1d4a' as const }
    const custom = tokenReferences({ semantic, bridge: BRIDGE, system: system.semantic })
    const { edges } = buildGraph('color', custom, Object.keys(defaultScales()), system.primitives)
    expect([...chainOf(edges, '--brand-primary')].sort()).toEqual(['--brand-primary', '--primary'])
  })

  it('sigue la cadena en los dos sentidos sin saltar a las hermanas', () => {
    const chain = chainOf(graph('color').edges, '--brand-primary')
    expect([...chain].sort()).toEqual(['--brand-primary', '--p-blue-600', '--primary'])
  })
})

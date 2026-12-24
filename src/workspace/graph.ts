/** Árbol primitivas → semánticas → puente de una categoría, ya colocado de arriba abajo. */
import type { SystemPrimitives } from '@/tokens/system'
import { groupsFor, groupTokens, type Category } from './groups'

export interface GraphNode {
  id: string
  /** 0 primitiva, 1 semántica, 2 puente. */
  layer: 0 | 1 | 2
  /** Centro del nodo, en filas. */
  row: number
}

export interface Graph {
  nodes: GraphNode[]
  edges: [from: string, to: string][]
  rows: number
}

export function buildGraph(
  category: Category,
  references: Map<string, string[]>,
  scales: string[],
  primitives: SystemPrimitives,
): Graph {
  const usage = groupsFor('semantic', category, scales)
  const semantic = usage.flatMap((group) => groupTokens(group, 'semantic', primitives))
  const bridge = usage.flatMap((group) => groupTokens(group, 'bridge', primitives))
  if (category === 'color') bridge.push('--magic-gradient')

  const order = [
    '--p-white',
    '--p-black',
    ...groupsFor('primitives', category, scales).flatMap((group) => groupTokens(group, 'semantic', primitives)),
  ]
  const targets = (id: string) => references.get(id) ?? []
  const position = (id: string) => order.indexOf(targets(id)[0]!)

  const edges: Graph['edges'] = [...semantic, ...bridge].flatMap((id) =>
    targets(id).map((target): [string, string] => [target, id]),
  )

  // Las semánticas se ordenan por su primitiva y cada una reserva hueco para sus puentes:
  // así las flechas no se cruzan.
  const sorted = [...semantic].sort((a, b) => position(a) - position(b))
  const parent = new Map(bridge.map((id) => [id, targets(id).find((target) => sorted.includes(target))]))
  const rowOf = new Map<string, number>()
  let row = 0
  for (const id of sorted) {
    const children = bridge.filter((variable) => parent.get(variable) === id)
    const height = Math.max(1, children.length)
    rowOf.set(id, row + (height - 1) / 2)
    children.forEach((child, index) => rowOf.set(child, row + index))
    row += height
  }
  // Puentes que leen una primitiva sin pasar por una semántica (la unidad de espacio).
  for (const id of bridge) if (!parent.get(id)) rowOf.set(id, row++)

  // Cada primitiva usada se centra entre quienes la usan, sin pisar a la anterior.
  const used = [...new Set(edges.map(([from]) => from).filter((from) => from.startsWith('--p-')))]
  const wanted = used.map((id) => {
    const users = edges.filter(([from]) => from === id).map(([, to]) => rowOf.get(to)!)
    return { id, row: users.reduce((sum, value) => sum + value, 0) / users.length }
  })
  let next = 0
  for (const { id, row: target } of wanted.sort((a, b) => a.row - b.row)) {
    const placed = Math.max(next, target)
    rowOf.set(id, placed)
    next = placed + 1
  }

  const node = (layer: GraphNode['layer']) => (id: string): GraphNode => ({ id, layer, row: rowOf.get(id)! })
  return {
    nodes: [...used.map(node(0)), ...semantic.map(node(1)), ...bridge.map(node(2))],
    edges,
    rows: Math.max(row, next),
  }
}

/** El nodo y todo lo que está antes o después de él en la cadena. */
export function chainOf(edges: Graph['edges'], id: string): Set<string> {
  const chain = new Set([id])
  const walk = (start: string, from: 0 | 1) => {
    for (const edge of edges) {
      const next = edge[from === 0 ? 1 : 0]
      if (edge[from] === start && !chain.has(next)) {
        chain.add(next)
        walk(next, from)
      }
    }
  }
  walk(id, 0)
  walk(id, 1)
  return chain
}

/** Lo que se puede marcar al exportar, repartido como en el editor. */
import type { SystemPrimitives } from '@/tokens/system'
import { CATEGORIES, groupsFor, groupTokens } from './groups'

export interface ExportItem { id: string, label: string, variables: string[] }
export interface ExportGroup { id: string, title: string, items: ExportItem[] }
export interface ExportCategory { id: string, label: string, groups: ExportGroup[] }

export function exportCatalog(scales: string[], primitives: SystemPrimitives): ExportCategory[] {
  return CATEGORIES.map(({ id, label }) => {
    const primitiveItems: ExportItem[] = groupsFor('primitives', id, scales).map((group) => ({
      id: `primitive:${group.id}`,
      label: group.title,
      variables: groupTokens(group, 'semantic', primitives),
    }))
    if (id === 'color')
      primitiveItems.push({ id: 'primitive:white-black', label: 'white y black', variables: ['--p-white', '--p-black'] })

    const groups = groupsFor('semantic', id, scales).map((group) => ({
      id: `${id}:${group.id}`,
      title: group.title,
      items: groupTokens(group, 'semantic', primitives).map((name) => ({ id: name, label: name, variables: [name] })),
    }))

    return { id, label, groups: [{ id: `${id}:primitives`, title: 'Primitivas', items: primitiveItems }, ...groups] }
  })
}

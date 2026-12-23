import { describe, expect, it } from 'vitest'
import { SPECIMENS } from '@/preview/specimens'
import { BRIDGE } from '@/tokens/bridge'
import { affectedVariables, dependentVariables, tokenReferences } from '@/tokens/dependencies'
import { defaultSemantic, SEMANTIC_NAMES } from '@/tokens/semantic'
import { defaultSystem, SYSTEM_BRIDGE, SYSTEM_NAMES } from '@/tokens/system'
import { CATEGORIES, groupsFor, type Group } from './groups'

const usage = CATEGORIES.flatMap(({ id }) => groupsFor('usage', id, []))
const names = (kind: 'color' | 'system') =>
  usage.flatMap((group: Group) => (group.kind === kind ? group.names : []) as string[])
const variables = usage.flatMap((group) => (group.kind === 'color' || group.kind === 'system' ? group.variables : []))

describe('grupos', () => {
  it('cada token semántico está en un grupo y solo en uno', () => {
    expect(names('color').sort()).toEqual([...SEMANTIC_NAMES].sort())
    expect(names('system').sort()).toEqual([...SYSTEM_NAMES].sort())
  })

  it('cada variable puente está en un grupo y solo en uno', () => {
    expect([...variables].sort()).toEqual([...Object.keys(BRIDGE), ...Object.keys(SYSTEM_BRIDGE)].sort())
  })

  it('hay un grupo por escala de color', () => {
    expect(groupsFor('primitives', 'color', ['grey', 'teal']).map((group) => group.id)).toEqual(['grey', 'teal'])
  })
})

describe('a qué afecta cada token', () => {
  const links = { semantic: defaultSemantic('light'), bridge: BRIDGE, system: defaultSystem().semantic }
  const affected = (token: string) => affectedVariables(tokenReferences(links), token)

  it('sigue la cadena desde la primitiva', () => {
    expect(affected('--p-blue-600')).toEqual(expect.arrayContaining(['primary', 'sidebar-primary']))
    expect(affected('--p-blue-600')).not.toContain('secondary')
    expect(affected('--brand-magic-gradient-from')).toEqual(['magic-gradient'])
    expect(affected('--p-font-size-2')).toEqual(['text-sm'])
    expect(affected('--p-space-unit-base')).toEqual(['spacing'])
    expect(affected('--card')).toEqual(['card'])
  })

  it('respeta el puente reasignado', () => {
    const references = tokenReferences({ ...links, bridge: { ...BRIDGE, card: 'primary' } })
    expect(affectedVariables(references, '--brand-primary')).toContain('card')
  })

  it('reúne el token y lo que depende de él, para sustituirlo al detectar elementos', () => {
    const all = dependentVariables(tokenReferences(links), '--p-blue-600')
    expect(all).toEqual(expect.arrayContaining(['--p-blue-600', '--brand-primary', '--primary']))
    expect(all).not.toContain('--secondary')
  })

  it('todas las variables puente se ven en algún ejemplo', () => {
    const shown = new Set<string>(SPECIMENS.flatMap((specimen) => specimen.variables))
    const all = [...Object.keys(BRIDGE), ...Object.keys(SYSTEM_BRIDGE), 'magic-gradient']
    expect(all.filter((variable) => !shown.has(variable))).toEqual([])
  })
})

import { describe, expect, it } from 'vitest'
import { fuzzyFilter } from './fuzzy'

const names = ['primary', 'primary-fg', 'popover-fg', 'sidebar-primary', 'sidebar-primary-fg', 'secondary-fg', 'muted']

describe('fuzzyFilter', () => {
  it('sin texto devuelve todo en su orden', () => {
    expect(fuzzyFilter('', names)).toEqual(names)
  })

  it('encuentra letras salteadas y prioriza los inicios de palabra', () => {
    expect(fuzzyFilter('spf', names)[0]).toBe('sidebar-primary-fg')
    expect(fuzzyFilter('pfg', names)[0]).toBe('primary-fg')
  })

  it('prioriza el nombre más corto y las letras seguidas', () => {
    expect(fuzzyFilter('prim', names)[0]).toBe('primary')
    expect(fuzzyFilter('mut', names)).toEqual(['muted'])
  })

  it('no distingue mayúsculas, ignora espacios y descarta lo que no encaja', () => {
    expect(fuzzyFilter('SIDE pri', names)[0]).toBe('sidebar-primary')
    expect(fuzzyFilter('zz', names)).toEqual([])
  })
})

import { describe, expect, it } from 'vitest'
import { defaultScales } from '@/tokens/primitives'
import { defaultSystem } from '@/tokens/system'
import { searchTokens, tokenIndex } from './search'

const index = tokenIndex(Object.keys(defaultScales()), defaultSystem().primitives)
const tokens = (query: string) => searchTokens(index, query).map((entry) => entry.token)

describe('buscador de variables', () => {
  it('no repite variables', () => {
    expect(new Set(index.map((entry) => entry.token)).size).toBe(index.length)
  })

  it('busca en las tres capas', () => {
    expect(tokens('primary')).toEqual(expect.arrayContaining(['--brand-primary', '--primary']))
    expect(tokens('blue-600')).toEqual(['--p-blue-600'])
  })

  it('exige todas las palabras, en cualquier orden', () => {
    expect(tokens('fg primary brand')).toEqual(['--brand-primary-fg', '--brand-sidebar-primary-fg'])
  })

  it('tolera letras salteadas si no hay coincidencia literal', () => {
    expect(tokens('brprim')[0]).toBe('--brand-primary')
  })

  it('sin texto o sin coincidencias no devuelve nada', () => {
    expect(tokens('  ')).toEqual([])
    expect(tokens('zzzz')).toEqual([])
  })
})

import { describe, expect, it } from 'vitest'
import { BRIDGE } from '@/tokens/bridge'
import { restoreState } from './persistence'

describe('restoreState', () => {
  it('usa los valores por defecto si no hay datos o están corruptos', () => {
    for (const raw of [null, '{', '"texto"', '{}']) {
      const state = restoreState(raw)
      expect(state.bridge).toEqual(BRIDGE)
      expect(state.format).toBe('hsl')
    }
  })

  it('recupera los cambios guardados', () => {
    const state = restoreState(
      JSON.stringify({
        scales: { blue: { base: { h: 280, s: 70, l: 50 }, overrides: { 100: { h: 1, s: 2, l: 3 } } } },
        semantic: { dark: { primary: 'violet-300' } },
        bridge: { primary: 'magic' },
        system: { primitives: { space: { 4: 20 } }, semantic: { radius: 'xl' } },
        format: 'hex',
      }),
    )
    expect(state.scales.blue!.base.h).toBe(280)
    expect(state.scales.blue!.overrides[100]).toEqual({ h: 1, s: 2, l: 3 })
    expect(state.semantic.dark.primary).toBe('violet-300')
    expect(state.semantic.light.primary).toBe('blue-600')
    expect(state.bridge.primary).toBe('magic')
    expect(state.format).toBe('hex')
    expect(state.system.primitives.space[4]).toBe(20)
    expect(state.system.semantic.radius).toBe('xl')
  })

  it('descarta valores que ya no son válidos', () => {
    const state = restoreState(
      JSON.stringify({
        scales: { blue: { base: { h: 'rojo', s: 1, l: 1 } } },
        semantic: { light: { primary: 'toString', inventado: 'white' } },
        bridge: { primary: 'no-existe', inventada: 'primary' },
        system: { primitives: { radius: { lg: -1 } }, semantic: { radius: 'enorme' } },
      }),
    )
    expect(state.scales.blue!.base.h).toBe(221)
    expect(state.semantic.light.primary).toBe('blue-600')
    expect(state.bridge).toEqual(BRIDGE)
    expect(state.system.primitives.radius.lg).toBe(10)
    expect(state.system.semantic.radius).toBe('lg')
  })

  it('recupera los colores añadidos y descarta los que no son válidos', () => {
    const base = { h: 175, s: 80, l: 30 }
    const state = restoreState(
      JSON.stringify({
        scales: { teal: { base, overrides: { 100: base } }, 'Mal Nombre': { base }, roto: { base: 'x' } },
        semantic: { light: { primary: 'teal-600', accent: 'roto-500' } },
      }),
    )
    expect(Object.keys(state.scales)).toContain('teal')
    expect(Object.keys(state.scales)).not.toContain('Mal Nombre')
    expect(Object.keys(state.scales)).not.toContain('roto')
    expect(state.scales.teal!.overrides[100]).toEqual(base)
    expect(state.semantic.light.primary).toBe('teal-600')
    expect(state.semantic.light.accent).toBe('grey-100')
  })

  it('migra lo guardado como background a surface', () => {
    const state = restoreState(
      JSON.stringify({
        semantic: { light: { background: 'grey-100', 'background-fg': 'black' } },
        bridge: { card: 'background' },
      }),
    )
    expect(state.semantic.light.surface).toBe('grey-100')
    expect(state.semantic.light['surface-fg']).toBe('black')
    expect(state.bridge.card).toBe('surface')
    expect(state.bridge.background).toBe('surface')
  })
})

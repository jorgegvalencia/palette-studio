import { describe, expect, it } from 'vitest'
import { restoreState } from '@/stores/persistence'
import { BRIDGE } from './bridge'
import { contrast } from './color'
import { PRESETS, presetTokens } from './presets'
import { resolvePrimitives } from './primitives'
import { resolveSemantic, SEMANTIC_PAIRS, THEMES } from './semantic'

const classic = presetTokens(PRESETS[0]!)

function ratios({ scales, semantic }: typeof classic) {
  const primitives = resolvePrimitives(scales)
  return THEMES.flatMap((theme) =>
    SEMANTIC_PAIRS.map(([background, foreground]) => ({
      pair: `${theme} ${background}`,
      ratio: contrast(resolveSemantic(primitives, semantic[theme][background]), resolveSemantic(primitives, semantic[theme][foreground])),
    })),
  )
}

describe('presets', () => {
  it('no repiten identificador', () => {
    expect(new Set(PRESETS.map((preset) => preset.id)).size).toBe(PRESETS.length)
  })

  it.each(PRESETS)('$label: todos sus valores sobreviven al guardado', (preset) => {
    const tokens = presetTokens(preset)
    const restored = restoreState(JSON.stringify({ ...tokens, bridge: BRIDGE, format: 'hsl' }))
    expect(restored.scales).toEqual(tokens.scales)
    expect(restored.semantic).toEqual(tokens.semantic)
    expect(restored.system).toEqual(tokens.system)
  })

  it.each(PRESETS)('$label: no empeora el contraste de los pares que ya cumplen AA', (preset) => {
    const reference = ratios(classic)
    const failing = ratios(presetTokens(preset)).filter(
      ({ ratio }, index) => reference[index]!.ratio >= 4.5 && ratio < 4.5,
    )
    expect(failing).toEqual([])
  })
})

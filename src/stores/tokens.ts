import { defineStore } from 'pinia'
import { computed, reactive, ref, watch } from 'vue'
import { BRIDGE } from '@/tokens/bridge'
import { formatColor, type ColorFormat, type Hsl } from '@/tokens/color'
import { buildCss } from '@/tokens/css'
import { DEFAULT_BASES, defaultScales, isBuiltinScale, resolvePrimitives, scaleNameError, type PrimitiveRef, type ScaleName } from '@/tokens/primitives'
import type { Step } from '@/tokens/scale'
import { defaultSemantic, SEMANTIC_NAMES, THEMES, type SemanticName, type SemanticValue, type Theme } from '@/tokens/semantic'
import { presetTokens, type Preset } from '@/tokens/presets'
import { defaultSystem, type NumericGroup, type Shadow, type SystemName } from '@/tokens/system'
import { loadState, saveState } from './persistence'

const defaults = {
  primitives: resolvePrimitives(defaultScales()),
  semantic: { light: defaultSemantic('light'), dark: defaultSemantic('dark') },
  system: defaultSystem(),
}

export const useTokensStore = defineStore('tokens', () => {
  const saved = loadState()
  const scales = reactive(saved.scales)
  const semantic = reactive(saved.semantic)
  const bridge = reactive(saved.bridge)
  const system = reactive(saved.system)
  const format = ref<ColorFormat>(saved.format)

  const primitives = computed(() => resolvePrimitives(scales))
  const css = computed(() =>
    buildCss({ primitives: primitives.value, semantic, bridge, system }),
  )

  const scaleNames = computed(() => Object.keys(scales))

  /** En un color añadido no hay valor de serie: solo cuentan los tonos retocados a mano. */
  function isPrimitiveModified(ref: PrimitiveRef) {
    const original = defaults.primitives[ref]
    if (original) return formatColor(primitives.value[ref]!, 'hex') !== formatColor(original, 'hex')
    const split = ref.lastIndexOf('-')
    return ref.slice(split + 1) in scales[ref.slice(0, split)]!.overrides
  }

  /** Semánticas, de cualquier tema, que apuntan a una escala. */
  const scaleUsages = (scale: ScaleName) =>
    THEMES.flatMap((theme) =>
      SEMANTIC_NAMES.filter((name) => semantic[theme][name].replace(/-\d+$/, '') === scale)
        .map((name) => ({ theme, name })),
    )

  function addScale(name: ScaleName, base: Hsl): boolean {
    if (scaleNameError(name, scales)) return false
    scales[name] = { base, overrides: {} }
    return true
  }

  /** Solo se eliminan los colores añadidos; sus semánticas vuelven al valor de serie. */
  function removeScale(name: ScaleName) {
    if (isBuiltinScale(name)) return
    for (const usage of scaleUsages(name)) resetSemantic(usage.theme, usage.name)
    delete scales[name]
  }
  const isSemanticModified = (theme: Theme, name: SemanticName) =>
    semantic[theme][name] !== defaults.semantic[theme][name]
  const isBridgeModified = (variable: string) => bridge[variable] !== BRIDGE[variable]

  // Las claves de cada grupo dependen del grupo; se tratan como un diccionario.
  const numbers = (tokens: typeof system, group: NumericGroup) =>
    tokens.primitives[group] as Record<string, number>
  const shadows = (tokens: typeof system) => tokens.primitives.shadow as Record<string, Shadow>

  const systemValue = (group: NumericGroup, key: string) => numbers(system, group)[key]!
  const shadowValue = (level: string) => shadows(system)[level]!

  const isNumberModified = (group: NumericGroup, key: string) =>
    systemValue(group, key) !== numbers(defaults.system, group)[key]
  const isShadowModified = (level: string) =>
    JSON.stringify(shadowValue(level)) !== JSON.stringify(shadows(defaults.system)[level])
  const isSystemModified = (name: SystemName) => system.semantic[name] !== defaults.system.semantic[name]

  function setNumber(group: NumericGroup, key: string, value: number) {
    numbers(system, group)[key] = value
  }

  function resetNumber(group: NumericGroup, key: string) {
    setNumber(group, key, numbers(defaults.system, group)[key]!)
  }

  function setShadow(level: string, field: keyof Shadow, value: number) {
    shadowValue(level)[field] = value
  }

  function resetShadow(level: string) {
    shadows(system)[level] = { ...shadows(defaults.system)[level]! }
  }

  function setSystem(name: SystemName, target: string) {
    system.semantic[name] = target
  }

  function resetSystem(name: SystemName) {
    system.semantic[name] = defaults.system.semantic[name]
  }

  /** Cambiar el color base regenera la escala; los tonos retocados se conservan. */
  function setBase(scale: ScaleName, color: Hsl) {
    scales[scale]!.base = color
  }

  function setStep(scale: ScaleName, step: Step, color: Hsl) {
    if (step === 500) setBase(scale, color)
    else scales[scale]!.overrides[step] = color
  }

  /** El 500 vuelve al color por defecto; el resto, al generado desde la base. */
  function resetStep(scale: ScaleName, step: Step) {
    if (step !== 500) delete scales[scale]!.overrides[step]
    else if (isBuiltinScale(scale)) setBase(scale, { ...DEFAULT_BASES[scale] })
  }

  function resetScale(scale: ScaleName) {
    if (isBuiltinScale(scale)) scales[scale] = defaultScales()[scale]!
    else scales[scale]!.overrides = {}
  }

  function setSemantic(theme: Theme, name: SemanticName, target: SemanticValue) {
    semantic[theme][name] = target
  }

  function resetSemantic(theme: Theme, name: SemanticName) {
    semantic[theme][name] = defaults.semantic[theme][name]
  }

  function setBridge(variable: string, name: SemanticName) {
    bridge[variable] = name
  }

  function resetBridge(variable: string) {
    bridge[variable] = BRIDGE[variable]!
  }

  function reset() {
    for (const name of Object.keys(scales)) if (!isBuiltinScale(name)) delete scales[name]
    Object.assign(scales, defaultScales())
    Object.assign(semantic, { light: defaultSemantic('light'), dark: defaultSemantic('dark') })
    Object.assign(bridge, BRIDGE)
    Object.assign(system, defaultSystem())
  }

  /** Sustituye toda la paleta por la del estilo; los colores añadidos se conservan. */
  function applyPreset(preset: Preset) {
    const tokens = presetTokens(preset)
    Object.assign(scales, tokens.scales)
    Object.assign(semantic, tokens.semantic)
    Object.assign(bridge, BRIDGE)
    Object.assign(system, tokens.system)
  }

  watch(
    [scales, semantic, bridge, system, format],
    () => saveState({ scales, semantic, bridge, system, format: format.value }),
    { deep: true },
  )

  return {
    scales, semantic, bridge, system, format, primitives, css,
    scaleNames, scaleUsages, addScale, removeScale,
    systemValue, shadowValue, isNumberModified, isShadowModified, isSystemModified,
    setNumber, resetNumber, setShadow, resetShadow, setSystem, resetSystem,
    isPrimitiveModified, isSemanticModified, isBridgeModified,
    setBase, setStep, resetStep, resetScale, setSemantic, resetSemantic, setBridge, resetBridge, reset, applyPreset,
  }
})

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useTheme } from '@/composables/useTheme'
import { useTokensStore } from '@/stores/tokens'
import { formatColor } from '@/tokens/color'
import { PRESETS, presetTokens, type Preset } from '@/tokens/presets'
import { resolvePrimitives } from '@/tokens/primitives'
import { resolveSemantic, type SemanticName } from '@/tokens/semantic'
import { FONT_STACKS, formatShadow } from '@/tokens/system'

const store = useTokensStore()
const { theme } = useTheme()
const open = ref(false)
const selected = ref<Preset | null>(null)

watch(open, () => (selected.value = null))

const SWATCHES: SemanticName[] = ['primary', 'secondary', 'accent', 'surface-fg', 'border']

/** Muestra de cada estilo en el tema activo. */
const previews = computed(() =>
  PRESETS.map((preset) => {
    const { scales, semantic, system } = presetTokens(preset)
    const primitives = resolvePrimitives(scales)
    const color = (name: SemanticName) => formatColor(resolveSemantic(primitives, semantic[theme.value][name]))
    const radius = (system.primitives.radius as Record<string, number>)[system.semantic.radius]
    const shadow = (system.primitives.shadow as Record<string, Parameters<typeof formatShadow>[0]>)[system.semantic['shadow-md']]!
    const font = (name: 'font-heading' | 'font-body') => FONT_STACKS[system.semantic[name] as keyof typeof FONT_STACKS]

    return {
      preset,
      swatches: SWATCHES.map(color),
      card: { background: color('surface'), color: color('surface-fg'), borderColor: color('border') },
      button: {
        background: color('primary'),
        color: color('primary-fg'),
        borderRadius: `${radius}px`,
        boxShadow: formatShadow(shadow),
        fontFamily: font('font-body'),
      },
      heading: { fontFamily: font('font-heading') },
    }
  }),
)

function apply() {
  if (!selected.value) return
  store.applyPreset(selected.value)
  open.value = false
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger as-child>
      <Button variant="outline" size="sm">Presets</Button>
    </DialogTrigger>
    <DialogContent class="editor-chrome bg-popover max-h-[90dvh] grid-rows-[auto_minmax(0,1fr)_auto] sm:max-w-3xl">
      <DialogHeader>
        <DialogTitle>Presets de estilo</DialogTitle>
        <DialogDescription>
          Sustituyen los colores, la tipografía, los radios y las sombras de las tres capas. Tus colores añadidos se conservan. No se puede deshacer.
        </DialogDescription>
      </DialogHeader>
      <div class="grid gap-3 overflow-y-auto p-1 sm:grid-cols-2 md:grid-cols-3">
        <button
          v-for="item in previews"
          :key="item.preset.id"
          type="button"
          :aria-pressed="selected?.id === item.preset.id"
          class="focus-visible:ring-ring/50 aria-pressed:border-foreground aria-pressed:ring-foreground flex flex-col gap-2 rounded-lg border p-2 text-left outline-none focus-visible:ring-3 aria-pressed:ring-1"
          @click="selected = item.preset"
        >
          <span class="flex flex-col items-start gap-2 rounded-md border p-3" :style="item.card" aria-hidden="true">
            <span class="text-lg leading-tight font-semibold" :style="item.heading">Aa Título</span>
            <span class="px-3 py-1 text-xs font-medium" :style="item.button">Botón</span>
            <span class="flex gap-1">
              <span v-for="(swatch, index) in item.swatches" :key="index" class="size-4 rounded-full border" :style="{ background: swatch }" />
            </span>
          </span>
          <span class="text-sm font-medium">{{ item.preset.label }}</span>
          <span class="text-muted-foreground text-xs">{{ item.preset.description }}</span>
        </button>
      </div>
      <DialogFooter>
        <Button variant="outline" @click="open = false">Cancelar</Button>
        <Button :disabled="!selected" @click="apply">Aplicar preset</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

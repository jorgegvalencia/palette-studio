<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from '@/composables/useTheme'
import { useTokensStore } from '@/stores/tokens'
import { contrast, formatColor } from '@/tokens/color'
import { STEPS } from '@/tokens/scale'
import { resolveSemantic, SEMANTIC_PAIRS } from '@/tokens/semantic'
import ShowcaseSection from './ShowcaseSection.vue'

const store = useTokensStore()
const { theme } = useTheme()

const pairs = computed(() =>
  SEMANTIC_PAIRS.map(([bg, fg]) => {
    const background = resolveSemantic(store.primitives, store.semantic[theme.value][bg])
    const foreground = resolveSemantic(store.primitives, store.semantic[theme.value][fg])
    return { name: bg, background, foreground, ratio: Math.floor(contrast(background, foreground) * 10) / 10 }
  }),
)
</script>

<template>
  <div class="space-y-10">
    <ShowcaseSection title="Escalas de color" hint="Primitivas --p-{escala}-{tono}. Pasa el cursor para ver el valor.">
      <div v-for="scale in store.scaleNames" :key="scale" class="flex items-center gap-2">
        <code class="w-16 shrink-0 text-xs wrap-anywhere">{{ scale }}</code>
        <div class="grid flex-1 grid-cols-9 gap-1">
          <div v-for="step in STEPS" :key="step" class="text-center">
            <div
              class="h-9 rounded-md border"
              :style="{ backgroundColor: formatColor(store.primitives[`${scale}-${step}`]) }"
              :title="`--p-${scale}-${step}: ${formatColor(store.primitives[`${scale}-${step}`], store.format)}`"
            />
            <span class="text-muted-foreground text-[0.65rem]">{{ step }}</span>
          </div>
        </div>
      </div>
    </ShowcaseSection>

    <ShowcaseSection title="Pares semánticos" hint="Fondo --brand-{nombre} con su texto --brand-{nombre}-fg.">
      <div class="grid gap-3 sm:grid-cols-2">
        <div
          v-for="pair in pairs"
          :key="pair.name"
          class="rounded-lg border px-3 py-2"
          :style="{ backgroundColor: formatColor(pair.background), color: formatColor(pair.foreground) }"
        >
          <code class="block text-xs">--brand-{{ pair.name }}</code>
          <span class="text-sm">{{ pair.ratio.toFixed(1) }}:1 · {{ pair.ratio >= 4.5 ? 'Cumple AA' : pair.ratio >= 3 ? 'Solo texto grande' : 'Insuficiente' }}</span>
        </div>
      </div>
    </ShowcaseSection>
  </div>
</template>

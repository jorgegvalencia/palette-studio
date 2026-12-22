<script setup lang="ts">
import { Check, TriangleAlert } from '@lucide/vue'
import { computed } from 'vue'
import { contrast, formatColor, type Hsl } from '@/tokens/color'

const props = defineProps<{ background: Hsl, foreground: Hsl }>()

const ratio = computed(() => contrast(props.background, props.foreground))
const level = computed(() => {
  if (ratio.value >= 4.5) return 'Cumple AA'
  if (ratio.value >= 3) return 'Solo texto grande'
  return 'Contraste insuficiente'
})
</script>

<template>
  <div class="flex items-center gap-2 text-xs">
    <span
      aria-hidden="true"
      class="rounded-sm border px-1.5 font-medium"
      :style="{ backgroundColor: formatColor(background), color: formatColor(foreground) }"
    >Aa</span>
    <component :is="ratio >= 4.5 ? Check : TriangleAlert" class="size-3.5 shrink-0" />
    <span :class="ratio >= 4.5 ? 'text-muted-foreground' : 'text-destructive font-medium'">
      {{ (Math.floor(ratio * 10) / 10).toFixed(1) }}:1 · {{ level }}
    </span>
  </div>
</template>

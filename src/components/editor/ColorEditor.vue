<script setup lang="ts">
import { Copy } from '@lucide/vue'
import { computed, ref, useId, watch } from 'vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { copyText } from '@/composables/useCopy'
import { formatColor, parseColor, type ColorFormat, type Hsl } from '@/tokens/color'

const props = defineProps<{ color: Hsl, format: ColorFormat, variable: string }>()
const emit = defineEmits<{ change: [color: Hsl] }>()

const id = useId()
const value = computed(() => formatColor(props.color, props.format))
const draft = ref(value.value)
const invalid = ref(false)
watch(value, (next) => {
  draft.value = next
  invalid.value = false
})

function commit() {
  if (draft.value === value.value) return
  const parsed = parseColor(draft.value)
  invalid.value = !parsed
  if (parsed) emit('change', parsed)
}

const channels = computed(() => {
  const { h, s, l } = props.color
  return [
    {
      key: 'h' as const,
      label: 'Tono',
      max: 360,
      track: `linear-gradient(to right, ${[0, 60, 120, 180, 240, 300, 360].map((hue) => `hsl(${hue} ${s}% ${l}%)`).join(', ')})`,
    },
    { key: 's' as const, label: 'Saturación', max: 100, track: `linear-gradient(to right, hsl(${h} 0% ${l}%), hsl(${h} 100% ${l}%))` },
    { key: 'l' as const, label: 'Luminosidad', max: 100, track: `linear-gradient(to right, #000, hsl(${h} ${s}% 50%), #fff)` },
  ]
})

function setChannel(key: keyof Hsl, event: Event) {
  emit('change', { ...props.color, [key]: Number((event.target as HTMLInputElement).value) })
}
</script>

<template>
  <Popover>
    <PopoverTrigger as-child>
      <button
        type="button"
        class="border-border focus-visible:ring-ring/50 size-6 shrink-0 cursor-pointer rounded-md border outline-none focus-visible:ring-3"
        :style="{ backgroundColor: formatColor(color) }"
        :aria-label="`Editar ${variable}`"
      />
    </PopoverTrigger>
    <PopoverContent side="right" align="start" class="editor-chrome bg-popover">
      <code class="text-xs">{{ variable }}</code>
      <div class="space-y-1">
        <div class="flex gap-2">
          <Input
            v-model="draft"
            :aria-label="`Valor de ${variable}`"
            :aria-invalid="invalid"
            class="font-mono text-xs"
            spellcheck="false"
            @keydown.enter="commit"
            @blur="commit"
          />
          <Button variant="outline" size="icon" aria-label="Copiar valor" @click="copyText(value)">
            <Copy />
          </Button>
        </div>
        <p v-if="invalid" class="text-destructive text-xs">Escribe un color HEX o HSL válido.</p>
      </div>
      <div v-for="channel in channels" :key="channel.key" class="space-y-1">
        <label :for="`${id}-${channel.key}`" class="flex justify-between text-xs">
          <span>{{ channel.label }}</span>
          <span class="text-muted-foreground">{{ Math.round(color[channel.key]) }}</span>
        </label>
        <input
          :id="`${id}-${channel.key}`"
          type="range"
          min="0"
          :max="channel.max"
          :value="color[channel.key]"
          class="color-range"
          :style="{ background: channel.track }"
          @input="setChannel(channel.key, $event)"
        >
      </div>
    </PopoverContent>
  </Popover>
</template>

<style scoped>
.color-range {
  appearance: none;
  width: 100%;
  height: 0.625rem;
  border-radius: 9999px;
  cursor: pointer;
}
.color-range::-webkit-slider-thumb {
  appearance: none;
  width: 1rem;
  height: 1rem;
  border-radius: 9999px;
  background: #fff;
  border: 1px solid #000;
  box-shadow: 0 0 0 1px #fff;
}
.color-range::-moz-range-thumb {
  width: 1rem;
  height: 1rem;
  border-radius: 9999px;
  background: #fff;
  border: 1px solid #000;
}
</style>

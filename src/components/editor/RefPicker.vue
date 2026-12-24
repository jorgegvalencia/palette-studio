<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useTokensStore } from '@/stores/tokens'
import { formatColor, parseColor } from '@/tokens/color'
import { scaleNameError, type PrimitiveRef } from '@/tokens/primitives'
import { STEPS } from '@/tokens/scale'
import { isLiteralColor, resolveSemantic, type LiteralColor, type SemanticValue } from '@/tokens/semantic'
import ColorPicker from './ColorPicker.vue'

const props = defineProps<{ modelValue: SemanticValue, variable: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: SemanticValue] }>()

const store = useTokensStore()
const open = ref(false)

function select(value: PrimitiveRef) {
  typed.value = false
  emit('update:modelValue', value)
  open.value = false
}

const id = useId()
const literal = computed(() => isLiteralColor(props.modelValue))
const hex = computed(() => formatColor(resolveSemantic(store.primitives, props.modelValue), 'hex') as LiteralColor)

// Campo de texto del color libre; admite HEX o HSL.
const draft = ref<string>(hex.value)
const invalid = ref(false)
// Hay algo escrito en el campo que todavía no se ha aplicado.
const typed = ref(false)
watch(hex, (next) => {
  typed.value = false
  draft.value = next
  invalid.value = false
})

function commit() {
  if (!typed.value) return
  typed.value = false
  const parsed = parseColor(draft.value)
  invalid.value = !parsed
  if (parsed) emit('update:modelValue', formatColor(parsed, 'hex') as LiteralColor)
}

const name = ref('')
const nameError = computed(() => (name.value ? scaleNameError(name.value, store.scales) : null))
watch(open, (isOpen) => {
  // Al cerrar pulsando fuera, el campo desaparece sin llegar a perder el foco.
  if (!isOpen) commit()
  name.value = ''
  draft.value = hex.value
  invalid.value = false
})

/** Crea la escala con el color como 500 y apunta la semántica a ella. */
function addToPrimitives() {
  if (!name.value || !store.addScale(name.value, parseColor(props.modelValue)!)) return
  select(`${name.value}-500`)
}
</script>

<template>
  <Popover v-model:open="open">
    <PopoverTrigger as-child>
      <Button
        variant="outline"
        size="xs"
        class="w-24 font-mono"
        :aria-label="`Referencia de ${variable}: ${modelValue}`"
        :title="literal ? 'Color libre, fuera de las primitivas' : undefined"
      >
        <span class="truncate">{{ modelValue }}</span>
      </Button>
    </PopoverTrigger>
    <PopoverContent side="right" align="start" class="editor-chrome bg-popover max-h-(--reka-popover-content-available-height) w-auto gap-2 overflow-y-auto p-3">
      <code class="text-xs">{{ variable }}</code>
      <div v-for="scale in store.scaleNames" :key="scale" class="flex items-center gap-1">
        <span class="w-16 shrink-0 truncate text-xs" :title="scale">{{ scale }}</span>
        <button
          v-for="step in STEPS"
          :key="step"
          type="button"
          class="border-border focus-visible:ring-ring aria-pressed:ring-foreground size-5 cursor-pointer rounded-sm border outline-none focus-visible:ring-2 aria-pressed:ring-2"
          :style="{ backgroundColor: formatColor(store.primitives[`${scale}-${step}`]!) }"
          :aria-label="`--p-${scale}-${step}`"
          :aria-pressed="modelValue === `${scale}-${step}`"
          :title="`--p-${scale}-${step}`"
          @click="select(`${scale}-${step}`)"
        />
      </div>
      <div class="flex gap-2">
        <Button
          v-for="value in (['white', 'black'] as const)"
          :key="value"
          variant="outline"
          size="xs"
          :aria-pressed="modelValue === value"
          @click="select(value)"
        >
          {{ value }}
        </Button>
      </div>
      <div class="w-0 min-w-full space-y-2 border-t pt-2">
        <label :for="`${id}-color`" class="text-xs font-medium">Color libre</label>
        <ColorPicker
          :model-value="hex"
          :label="variable"
          @update:model-value="emit('update:modelValue', $event)"
        />
        <div class="flex gap-2">
          <Input
            :id="`${id}-color`"
            v-model="draft"
            class="h-8 font-mono text-xs"
            spellcheck="false"
            :aria-invalid="invalid"
            @input="typed = true"
            @keydown.enter="commit"
            @blur="commit"
          />
        </div>
        <p v-if="invalid" class="text-destructive text-xs">Escribe un color HEX o HSL válido.</p>
        <form v-if="literal" class="space-y-1" novalidate @submit.prevent="addToPrimitives">
          <label :for="`${id}-name`" class="text-muted-foreground text-xs">¿Añadirlo a las primitivas? Ponle nombre:</label>
          <div class="flex gap-2">
            <Input
              :id="`${id}-name`"
              v-model="name"
              placeholder="teal"
              class="h-8 font-mono text-xs"
              autocomplete="off"
              spellcheck="false"
              :aria-invalid="Boolean(nameError)"
            />
            <Button type="submit" size="sm" :disabled="!name || Boolean(nameError)">Añadir</Button>
          </div>
          <p v-if="nameError" class="text-destructive text-xs">{{ nameError }}</p>
        </form>
      </div>
    </PopoverContent>
  </Popover>
</template>

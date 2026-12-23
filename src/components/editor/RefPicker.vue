<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useTokensStore } from '@/stores/tokens'
import { formatColor } from '@/tokens/color'
import { type PrimitiveRef } from '@/tokens/primitives'
import { STEPS } from '@/tokens/scale'

defineProps<{ modelValue: PrimitiveRef, variable: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: PrimitiveRef] }>()

const store = useTokensStore()
const open = ref(false)

function select(value: PrimitiveRef) {
  emit('update:modelValue', value)
  open.value = false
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
    </PopoverContent>
  </Popover>
</template>

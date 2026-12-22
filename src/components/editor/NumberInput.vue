<script setup lang="ts">
import { ref, watch } from 'vue'
import { Input } from '@/components/ui/input'

const props = defineProps<{ modelValue: number, min: number, max: number, step?: number, label: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

const draft = ref(String(props.modelValue))
watch(() => props.modelValue, (value) => {
  if (Number(draft.value) !== value) draft.value = String(value)
})

// Solo se publican valores dentro de rango, para no aplicar estados a medio escribir.
function input(value: string | number) {
  draft.value = String(value)
  const number = Number(draft.value)
  if (draft.value.trim() !== '' && number >= props.min && number <= props.max) {
    emit('update:modelValue', number)
  }
}
</script>

<template>
  <Input
    type="number"
    :model-value="draft"
    :min="min"
    :max="max"
    :step="step ?? 1"
    :aria-label="label"
    class="h-7 w-20 px-2 font-mono text-xs"
    @update:model-value="input"
    @blur="draft = String(modelValue)"
  />
</template>

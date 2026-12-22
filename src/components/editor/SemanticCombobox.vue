<script setup lang="ts">
import { Check, ChevronsUpDown } from '@lucide/vue'
import type { AcceptableValue } from 'reka-ui'
import { computed, ref, watch } from 'vue'
import { Button } from '@/components/ui/button'
import {
  Combobox, ComboboxAnchor, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList, ComboboxTrigger, ComboboxViewport,
} from '@/components/ui/combobox'
import { fuzzyFilter } from '@/lib/fuzzy'
import { SEMANTIC_NAMES, type SemanticName } from '@/tokens/semantic'

defineProps<{ modelValue: SemanticName, label: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: SemanticName] }>()

const open = ref(false)
const query = ref('')
const matches = computed(() => fuzzyFilter(query.value, SEMANTIC_NAMES))
watch(open, (isOpen) => {
  if (!isOpen) query.value = ''
})

function select(value: AcceptableValue) {
  emit('update:modelValue', value as SemanticName)
}
</script>

<template>
  <Combobox v-model:open="open" :model-value="modelValue" ignore-filter @update:model-value="select">
    <ComboboxAnchor as-child>
      <ComboboxTrigger as-child>
        <Button variant="outline" size="sm" class="w-36 justify-between font-mono text-xs" :aria-label="`${label}: ${modelValue}`">
          <span class="truncate">{{ modelValue }}</span>
          <ChevronsUpDown class="opacity-50" />
        </Button>
      </ComboboxTrigger>
    </ComboboxAnchor>
    <ComboboxList align="end" class="editor-chrome bg-popover w-56">
      <!-- El campo es solo para buscar: sin esto se abriría con el token actual escrito. -->
      <ComboboxInput v-model="query" :display-value="() => ''" placeholder="Buscar token…" :aria-label="`Buscar token para ${label}`" class="font-mono text-xs" />
      <ComboboxEmpty>Sin coincidencias</ComboboxEmpty>
      <ComboboxViewport>
        <ComboboxItem v-for="name in matches" :key="name" :value="name" class="font-mono text-xs">
          {{ name }}
          <Check v-if="name === modelValue" class="absolute right-2" />
        </ComboboxItem>
      </ComboboxViewport>
    </ComboboxList>
  </Combobox>
</template>

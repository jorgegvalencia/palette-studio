<script setup lang="ts">
import { computed } from 'vue'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useTokensStore } from '@/stores/tokens'
import { optionsFor, SYSTEM_NAMES, SYSTEM_SEMANTIC, type SystemName } from '@/tokens/system'
import { CATEGORY_GROUPS, type SystemCategory } from './categories'
import TokenRow from './TokenRow.vue'

const props = defineProps<{ category: SystemCategory }>()
const store = useTokensStore()

const names = computed(() =>
  SYSTEM_NAMES.filter((name) => CATEGORY_GROUPS[props.category].includes(SYSTEM_SEMANTIC[name].group)),
)
const options = (name: SystemName) => optionsFor(SYSTEM_SEMANTIC[name].group, store.system.primitives)
</script>

<template>
  <div class="space-y-1">
    <p class="text-muted-foreground pb-2 text-xs">A qué primitiva apunta cada uso. Igual en ambos temas.</p>
    <TokenRow
      v-for="name in names"
      :key="name"
      :variable="`--brand-${name}`"
      :modified="store.isSystemModified(name)"
      @reset="store.resetSystem(name)"
    >
      <Select
        :model-value="store.system.semantic[name]"
        @update:model-value="store.setSystem(name, String($event))"
      >
        <SelectTrigger size="sm" class="w-28 font-mono text-xs" :aria-label="`Primitiva de --brand-${name}`">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper" class="editor-chrome bg-popover max-h-72">
          <SelectItem v-for="option in options(name)" :key="option" :value="option" class="font-mono text-xs">
            {{ option }}
          </SelectItem>
        </SelectContent>
      </Select>
    </TokenRow>
  </div>
</template>

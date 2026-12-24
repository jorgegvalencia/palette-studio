<script setup lang="ts">
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useTokensStore } from '@/stores/tokens'
import { optionsFor, SYSTEM_BRIDGE, SYSTEM_SEMANTIC, type SystemName } from '@/tokens/system'
import BridgeChips from './BridgeChips.vue'
import TokenRow from './TokenRow.vue'

defineProps<{ names: SystemName[], bare?: boolean }>()
const store = useTokensStore()

const options = (name: SystemName) => optionsFor(SYSTEM_SEMANTIC[name].group, store.system.primitives)
const bridgeOf = (name: SystemName) =>
  Object.keys(SYSTEM_BRIDGE).filter((variable) => SYSTEM_BRIDGE[variable] === `var(--brand-${name})`)
</script>

<template>
  <div class="space-y-2">
    <p v-if="!bare" class="text-muted-foreground text-xs">A qué primitiva apunta cada uso. Igual en ambos temas.</p>
    <div v-for="name in names" :key="name" :data-token="`--brand-${name}`" class="token-row space-y-1">
      <TokenRow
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
      <BridgeChips :variables="bridgeOf(name)" />
    </div>
  </div>
</template>

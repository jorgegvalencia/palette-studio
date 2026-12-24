<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
import { useTokensStore } from '@/stores/tokens'
import { resolveSemantic, type SemanticName } from '@/tokens/semantic'
import ColorSwatch from './ColorSwatch.vue'
import SemanticCombobox from './SemanticCombobox.vue'
import TokenRow from './TokenRow.vue'

defineProps<{ variables: string[], bare?: boolean }>()
const store = useTokensStore()
const { theme } = useTheme()

const colorOf = (name: SemanticName) => resolveSemantic(store.primitives, store.semantic[theme.value][name])
</script>

<template>
  <div class="space-y-2">
    <p v-if="!bare" class="text-muted-foreground text-xs">Qué token semántico usa cada variable de shadcn-vue. Igual en ambos temas.</p>
    <p v-if="!variables.length" class="text-muted-foreground text-xs">
      Este grupo no tiene variables puente: <code>--magic-gradient</code> se construye directamente con sus dos semánticas.
    </p>
    <div v-for="variable in variables" :key="variable" :data-token="`--${variable}`" class="token-row">
      <TokenRow
        :variable="`--${variable}`"
        :modified="store.isBridgeModified(variable)"
        @reset="store.resetBridge(variable)"
      >
        <template #swatch><ColorSwatch :color="colorOf(store.bridge[variable]!)" /></template>
        <SemanticCombobox
          :model-value="store.bridge[variable]!"
          :label="`Token de --${variable}`"
          @update:model-value="store.setBridge(variable, $event)"
        />
      </TokenRow>
    </div>
  </div>
</template>

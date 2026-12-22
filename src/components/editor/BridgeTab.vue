<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
import { useTokensStore } from '@/stores/tokens'
import { BRIDGE } from '@/tokens/bridge'
import { type SemanticName } from '@/tokens/semantic'
import ColorSwatch from './ColorSwatch.vue'
import { groupBy } from './groups'
import SemanticCombobox from './SemanticCombobox.vue'
import TokenRow from './TokenRow.vue'

const store = useTokensStore()
const { theme } = useTheme()

// Se agrupa por el destino original para que las filas no salten al reasignarlas.
const groups = groupBy(Object.keys(BRIDGE), (variable) => BRIDGE[variable]!)

const colorOf = (name: SemanticName) => store.primitives[store.semantic[theme.value][name]]
</script>

<template>
  <div class="space-y-4">
    <p class="text-muted-foreground text-xs">Qué token semántico usa cada variable de shadcn-vue. Igual en ambos temas.</p>
    <section v-for="group in groups" :key="group.title" class="space-y-2">
      <template v-if="group.items.length">
        <h3 class="text-sm font-semibold">{{ group.title }}</h3>
        <TokenRow
          v-for="variable in group.items"
          :key="variable"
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
      </template>
    </section>
  </div>
</template>

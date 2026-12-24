<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from '@/composables/useTheme'
import { useTokensStore } from '@/stores/tokens'
import { resolveSemantic, SEMANTIC_NAMES, type SemanticName } from '@/tokens/semantic'
import BridgeChips from './BridgeChips.vue'
import ColorSwatch from './ColorSwatch.vue'
import ContrastBadge from './ContrastBadge.vue'
import RefPicker from './RefPicker.vue'
import TokenRow from './TokenRow.vue'

defineProps<{ names: SemanticName[], bare?: boolean }>()
const store = useTokensStore()
const { theme } = useTheme()

const mapping = computed(() => store.semantic[theme.value])
const colorOf = (name: SemanticName) => resolveSemantic(store.primitives, mapping.value[name])

/** Para un `-fg`, el fondo sobre el que se pinta. */
const backgroundOf = (name: SemanticName) => SEMANTIC_NAMES.find((candidate) => `${candidate}-fg` === name)
const bridgeOf = (name: SemanticName) => Object.keys(store.bridge).filter((variable) => store.bridge[variable] === name)
</script>

<template>
  <div class="space-y-2">
    <p v-if="!bare" class="text-muted-foreground text-xs">
      Editando el tema <strong>{{ theme === 'light' ? 'claro' : 'oscuro' }}</strong>. Cámbialo desde la barra superior.
    </p>
    <div v-for="name in names" :key="name" :data-token="`--brand-${name}`" class="token-row space-y-1">
      <TokenRow
        :variable="`--brand-${name}`"
        :modified="store.isSemanticModified(theme, name)"
        @reset="store.resetSemantic(theme, name)"
      >
        <template #swatch><ColorSwatch :color="colorOf(name)" /></template>
        <RefPicker
          :model-value="mapping[name]"
          :variable="`--brand-${name}`"
          @update:model-value="store.setSemantic(theme, name, $event)"
        />
      </TokenRow>
      <BridgeChips class="pl-8" :variables="bridgeOf(name)" />
      <ContrastBadge
        v-if="backgroundOf(name)"
        class="pl-8"
        :background="colorOf(backgroundOf(name)!)"
        :foreground="colorOf(name)"
      />
    </div>
  </div>
</template>

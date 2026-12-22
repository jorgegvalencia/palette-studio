<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from '@/composables/useTheme'
import { useTokensStore } from '@/stores/tokens'
import { SEMANTIC_NAMES, type SemanticName } from '@/tokens/semantic'
import ColorSwatch from './ColorSwatch.vue'
import ContrastBadge from './ContrastBadge.vue'
import { groupBy } from './groups'
import RefPicker from './RefPicker.vue'
import TokenRow from './TokenRow.vue'

const store = useTokensStore()
const { theme } = useTheme()

const groups = groupBy(SEMANTIC_NAMES, (name) => name)
const mapping = computed(() => store.semantic[theme.value])
const colorOf = (name: SemanticName) => store.primitives[mapping.value[name]]

/** Para un `-fg`, el fondo sobre el que se pinta. */
const backgroundOf = (name: SemanticName) =>
  SEMANTIC_NAMES.find((candidate) => `${candidate}-fg` === name)
</script>

<template>
  <div class="space-y-4">
    <p class="text-muted-foreground text-xs">
      Editando el tema <strong>{{ theme === 'light' ? 'claro' : 'oscuro' }}</strong>. Cámbialo desde la barra superior.
    </p>
    <section v-for="group in groups" :key="group.title" class="space-y-1">
      <h3 class="text-sm font-semibold">{{ group.title }}</h3>
      <div v-for="name in group.items" :key="name">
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
        <ContrastBadge
          v-if="backgroundOf(name)"
          class="pt-1 pb-3 pl-8"
          :background="colorOf(backgroundOf(name)!)"
          :foreground="colorOf(name)"
        />
      </div>
    </section>
  </div>
</template>

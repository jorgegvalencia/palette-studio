<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
import { useTokensStore } from '@/stores/tokens'
import { formatColor } from '@/tokens/color'
import { resolveSemantic, type SemanticName } from '@/tokens/semantic'
import type { TokenEntry } from '@/workspace/search'

defineProps<{ results: TokenEntry[] }>()
defineEmits<{ select: [entry: TokenEntry] }>()

const store = useTokensStore()
const { theme } = useTheme()

const semantic = (name: string) =>
  formatColor(resolveSemantic(store.primitives, store.semantic[theme.value][name as SemanticName]))

/** Color que pinta la variable en el tema activo. */
function swatch({ token, layer }: TokenEntry) {
  if (layer === 'primitives') return formatColor(store.primitives[token.slice('--p-'.length) as keyof typeof store.primitives]!)
  if (layer === 'semantic') return semantic(token.slice('--brand-'.length))
  return semantic(store.bridge[token.slice('--'.length)]!)
}
</script>

<template>
  <div class="pt-2">
    <p class="text-muted-foreground pb-1 text-xs" role="status">
      {{ results.length === 0 ? 'Ninguna variable coincide.' : results.length === 1 ? '1 variable' : `${results.length} variables` }}
    </p>
    <ul>
      <li v-for="entry in results" :key="entry.token">
        <button
          type="button"
          class="hover:bg-muted focus-visible:ring-ring/50 flex w-full cursor-pointer items-center gap-2 rounded-md px-1.5 py-1 text-left outline-none focus-visible:ring-3"
          @click="$emit('select', entry)"
        >
          <span
            v-if="entry.category === 'color'"
            aria-hidden="true"
            class="size-5 shrink-0 rounded-md border"
            :style="{ backgroundColor: swatch(entry) }"
          />
          <span class="min-w-0">
            <code class="block text-xs wrap-anywhere">{{ entry.token }}</code>
            <span class="text-muted-foreground block text-[0.7rem]">{{ entry.path }}</span>
          </span>
        </button>
      </li>
    </ul>
  </div>
</template>

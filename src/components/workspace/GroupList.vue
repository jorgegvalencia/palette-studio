<script setup lang="ts">
import AddColorDialog from '@/components/editor/AddColorDialog.vue'
import { useWorkspace } from '@/composables/useWorkspace'
import { useTokensStore } from '@/stores/tokens'
import { formatColor } from '@/tokens/color'
import { STEPS } from '@/tokens/scale'

const store = useTokensStore()
const { section, category, groups, group, select } = useWorkspace()

const modified = (scale: string) => STEPS.some((step) => store.isPrimitiveModified(`${scale}-${step}`))
</script>

<template>
  <nav
    aria-label="Grupos"
    class="editor-chrome flex shrink-0 gap-1 overflow-x-auto border-b p-2 [scrollbar-gutter:stable] lg:w-44 lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto lg:border-r lg:border-b-0"
  >
    <button
      v-for="item in groups"
      :key="item.id"
      type="button"
      class="focus-visible:ring-ring/50 shrink-0 cursor-pointer rounded-md px-3 py-2 text-left text-sm outline-none focus-visible:ring-3 lg:w-full"
      :class="group?.id === item.id ? 'bg-muted font-medium' : 'text-muted-foreground hover:bg-muted/60'"
      :aria-current="group?.id === item.id ? 'true' : undefined"
      @click="select(item.id)"
    >
      <span class="flex items-center justify-between gap-2">
        <span class="wrap-anywhere">{{ item.title }}</span>
        <span v-if="item.kind === 'scale' && modified(item.scale)" title="Modificada" class="text-muted-foreground text-xs">●</span>
      </span>
      <span v-if="item.kind === 'scale'" class="mt-1 flex h-2 w-24 overflow-hidden rounded-sm lg:w-full" aria-hidden="true">
        <span
          v-for="step in STEPS"
          :key="step"
          class="flex-1"
          :style="{ backgroundColor: formatColor(store.primitives[`${item.scale}-${step}`]!) }"
        />
      </span>
    </button>
    <div v-if="section === 'primitives' && category === 'color'" class="shrink-0 lg:pt-2">
      <AddColorDialog @added="select" />
    </div>
  </nav>
</template>

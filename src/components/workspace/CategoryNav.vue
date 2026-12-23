<script setup lang="ts">
import { useWorkspace } from '@/composables/useWorkspace'
import { CATEGORIES } from '@/workspace/groups'

const { category } = useWorkspace()
</script>

<template>
  <nav aria-label="Categorías de tokens" class="editor-chrome flex shrink-0 gap-1 overflow-x-auto border-b px-4 py-2">
    <button
      v-for="item in CATEGORIES"
      :key="item.id"
      type="button"
      class="focus-visible:ring-ring/50 cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium outline-none focus-visible:ring-3"
      :class="category === item.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'"
      :aria-current="category === item.id ? 'page' : undefined"
      @click="category = item.id"
    >
      {{ item.label }}
    </button>
  </nav>
</template>

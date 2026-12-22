<script setup lang="ts">
defineProps<{ title: string, hint?: string }>()
</script>

<template>
  <section :data-section="title" class="scroll-mt-6 space-y-4">
    <div>
      <h2 class="font-heading text-lg font-semibold">{{ title }}</h2>
      <p v-if="hint" class="text-muted-foreground text-sm">{{ hint }}</p>
    </div>
    <slot />
  </section>
</template>

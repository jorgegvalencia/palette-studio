<script setup lang="ts">
defineProps<{ title: string, hint?: string, group?: string }>()
</script>

<template>
  <section :data-section="title" :data-group="group" class="scroll-mt-6 space-y-4">
    <div data-heading>
      <h2 class="font-heading text-lg font-semibold">{{ title }}</h2>
      <p v-if="hint" class="text-muted-foreground text-sm">{{ hint }}</p>
    </div>
    <slot />
  </section>
</template>

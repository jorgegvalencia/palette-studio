<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <div class="space-y-2">
    <p data-heading class="text-muted-foreground text-xs font-medium">{{ label }}</p>
    <slot />
  </div>
</template>

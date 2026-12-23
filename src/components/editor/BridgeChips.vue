<script setup lang="ts">
/** Variables de shadcn-vue y Tailwind que consumen un token semántico. */
defineProps<{ variables: string[] }>()
</script>

<template>
  <ul v-if="variables.length" aria-label="Variables puente que lo usan" class="flex flex-wrap gap-1">
    <li v-for="variable in variables" :key="variable" class="text-muted-foreground rounded border border-dashed px-1 font-mono text-[0.65rem]">
      --{{ variable }}
    </li>
  </ul>
</template>

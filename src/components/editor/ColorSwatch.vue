<script setup lang="ts">
import { formatColor, type Hsl } from '@/tokens/color'

defineProps<{ color: Hsl }>()
</script>

<template>
  <span
    aria-hidden="true"
    class="border-border block size-6 shrink-0 rounded-md border"
    :style="{ backgroundColor: formatColor(color) }"
  />
</template>

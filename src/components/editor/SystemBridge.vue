<script setup lang="ts">
import { SYSTEM_BRIDGE } from '@/tokens/system'

defineProps<{ variables: string[], bare?: boolean }>()
</script>

<template>
  <div class="space-y-2">
    <p v-if="!bare" class="text-muted-foreground text-xs">
      Variables que leen Tailwind y shadcn-vue. Son fijas: cambia su valor desde Semánticas.
    </p>
    <dl class="space-y-1 text-xs">
      <div v-for="variable in variables" :key="variable" :data-token="`--${variable}`" tabindex="0" class="token-row">
        <dt class="font-mono wrap-anywhere">--{{ variable }}</dt>
        <dd class="text-muted-foreground font-mono wrap-anywhere">{{ SYSTEM_BRIDGE[variable] }}</dd>
      </div>
    </dl>
  </div>
</template>

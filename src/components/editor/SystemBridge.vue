<script setup lang="ts">
import { computed } from 'vue'
import { SYSTEM_BRIDGE } from '@/tokens/system'
import { BRIDGE_FILTER, type SystemCategory } from './categories'

const props = defineProps<{ category: SystemCategory }>()

const entries = computed(() =>
  Object.entries(SYSTEM_BRIDGE).filter(([variable]) => BRIDGE_FILTER[props.category].test(variable)),
)
</script>

<template>
  <div class="space-y-2">
    <p class="text-muted-foreground text-xs">
      Variables que leen Tailwind y shadcn-vue. Son fijas: cambia su valor desde Semánticas.
    </p>
    <p v-if="category === 'space'" class="text-muted-foreground text-xs">
      Los componentes de shadcn-vue siguen la unidad base. Los espacios con nombre se usan en tus
      layouts (<code>p-card</code>, <code>gap-field</code>…).
    </p>
    <dl class="space-y-2 text-xs">
      <div v-for="[variable, value] in entries" :key="variable">
        <dt class="font-mono wrap-anywhere">--{{ variable }}</dt>
        <dd class="text-muted-foreground font-mono wrap-anywhere">{{ value }}</dd>
      </div>
    </dl>
  </div>
</template>

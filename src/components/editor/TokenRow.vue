<script setup lang="ts">
import { RotateCcw } from '@lucide/vue'
import { Button } from '@/components/ui/button'

// Sin el valor por defecto, Vue convierte un booleano ausente en `false`.
withDefaults(defineProps<{ variable: string, modified: boolean, resettable?: boolean }>(), { resettable: undefined })
defineEmits<{ reset: [] }>()
</script>

<template>
  <div class="flex min-h-8 items-center gap-2">
    <slot name="swatch" />
    <div class="min-w-0 flex-1">
      <code class="block text-xs wrap-anywhere">{{ variable }}</code>
      <span v-if="modified" class="text-muted-foreground block text-[0.7rem]">● modificada</span>
    </div>
    <slot />
    <Button
      v-if="resettable ?? modified"
      variant="ghost"
      size="icon-xs"
      :aria-label="`Restaurar ${variable}`"
      title="Restaurar"
      @click="$emit('reset')"
    >
      <RotateCcw />
    </Button>
  </div>
</template>

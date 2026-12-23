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
    <!-- La marca y el botón de restaurar no ocupan sitio nuevo: así nada se mueve al modificar. -->
    <div class="relative min-w-0 flex-1">
      <span v-if="modified" class="bg-foreground absolute top-1/2 -left-1.5 size-1 -translate-y-1/2 rounded-full" title="Modificada">
        <span class="sr-only">Modificada</span>
      </span>
      <code class="block text-xs wrap-anywhere">{{ variable }}</code>
    </div>
    <slot />
    <Button
      :class="{ invisible: !(resettable ?? modified) }"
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

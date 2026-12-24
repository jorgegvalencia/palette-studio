<script setup lang="ts">
import { CircleCheck, Info, OctagonX, TriangleAlert } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { toastStates } from '@/lib/stateVariants'

const states = [
  { type: 'info', title: 'Hay una versión nueva', icon: Info },
  { type: 'success', title: 'Publicado', icon: CircleCheck },
  { type: 'warning', title: 'Tu plan caduca pronto', icon: TriangleAlert },
  { type: 'error', title: 'No se ha podido guardar', icon: OctagonX },
] as const
</script>

<template>
  <div class="space-y-3">
    <Progress :model-value="60" aria-label="Progreso" />
    <Progress
      v-for="(state, index) in (['info', 'success', 'warning', 'danger'] as const)"
      :key="state"
      :model-value="35 + index * 18"
      :variant="state"
      :aria-label="`Progreso ${state}`"
    />
    <div class="flex items-center gap-3" aria-hidden="true">
      <Skeleton class="size-10 rounded-full" />
      <div class="flex-1 space-y-2">
        <Skeleton class="h-4 w-2/3" />
        <Skeleton class="h-4 w-1/2" />
      </div>
    </div>
    <!-- Réplica fija de un toast, para verlo sin lanzarlo. -->
    <div class="bg-popover text-popover-foreground border-border flex items-center gap-2 rounded-lg border p-3 text-sm shadow-lg">
      <CircleCheck class="size-4 shrink-0" />
      <div class="min-w-0 flex-1">
        <p class="font-medium">Cambios guardados</p>
        <p class="text-muted-foreground text-xs">Hace un momento</p>
      </div>
      <Button size="xs">Deshacer</Button>
    </div>
    <div
      v-for="state in states"
      :key="state.type"
      class="flex items-center gap-2 rounded-lg border p-3 text-sm shadow-lg"
      :class="toastStates[state.type]"
    >
      <component :is="state.icon" class="size-4 shrink-0" />
      <p class="min-w-0 flex-1 font-medium">{{ state.title }}</p>
    </div>
  </div>
</template>

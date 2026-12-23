<script setup lang="ts">
import { CircleCheck } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
</script>

<template>
  <div class="space-y-3">
    <Progress :model-value="60" aria-label="Progreso" />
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
  </div>
</template>

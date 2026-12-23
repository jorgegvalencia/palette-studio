<script setup lang="ts">
import { CircleCheck, Info, OctagonX, Sparkles, TriangleAlert } from '@lucide/vue'
import { Alert, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

// Cada estado lleva icono y texto para no depender solo del color.
const states = [
  { id: 'info', title: 'Hay una versión nueva', icon: Info },
  { id: 'success', title: 'Cambios publicados', icon: CircleCheck },
  { id: 'warning', title: 'Tu plan caduca pronto', icon: TriangleAlert },
  { id: 'danger', title: 'El pago ha fallado', icon: OctagonX },
  { id: 'magic', title: 'Borrador preparado', icon: Sparkles },
] as const
</script>

<template>
  <div class="space-y-4">
    <div v-for="state in states" :key="state.id" class="space-y-2">
      <div class="flex flex-wrap items-center gap-2">
        <Button size="sm" :variant="state.id"><component :is="state.icon" /> {{ state.id }}</Button>
        <Button size="sm" :variant="`${state.id}-subtle`">Suave</Button>
        <Badge :variant="state.id">Sólido</Badge>
        <Badge :variant="`${state.id}-subtle`">Suave</Badge>
      </div>
      <Alert :variant="`${state.id}-subtle`">
        <component :is="state.icon" />
        <AlertTitle>{{ state.title }}</AlertTitle>
      </Alert>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button size="sm" variant="magic-gradient"><Sparkles /> Generar con IA</Button>
      <Badge variant="magic-gradient">Degradado</Badge>
    </div>
  </div>
</template>

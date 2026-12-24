<script setup lang="ts">
import { CircleCheck, Info, OctagonX, TriangleAlert } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

const states = [
  { id: 'info', title: 'Hay una versión nueva', icon: Info },
  { id: 'success', title: 'Cambios publicados', icon: CircleCheck },
  { id: 'warning', title: 'Tu plan caduca pronto', icon: TriangleAlert },
  { id: 'danger', title: 'Pago rechazado', icon: OctagonX },
] as const
</script>

<template>
  <div class="space-y-2">
    <Alert>
      <Info />
      <AlertTitle>Información</AlertTitle>
      <AlertDescription>Alert neutro, sobre el color de card.</AlertDescription>
    </Alert>
    <Alert variant="destructive">
      <OctagonX />
      <AlertTitle>No se ha podido guardar</AlertTitle>
      <AlertDescription>Vuelve a intentarlo en un momento.</AlertDescription>
    </Alert>
    <Alert v-for="state in states" :key="state.id" :variant="`${state.id}-subtle`">
      <component :is="state.icon" />
      <AlertTitle>{{ state.title }}</AlertTitle>
    </Alert>
  </div>
</template>

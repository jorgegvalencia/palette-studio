<script setup lang="ts">
import { Info, OctagonX } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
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
  </div>
</template>

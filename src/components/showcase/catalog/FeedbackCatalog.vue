<script setup lang="ts">
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import ShowcaseSection from '../ShowcaseSection.vue'
import ShowcaseVariant from '../ShowcaseVariant.vue'

const save = () => new Promise<void>((resolve) => setTimeout(resolve, 1500))

const toasts = [
  ['Simple', () => toast('Cambios guardados')],
  ['Con descripción', () => toast('Cambios guardados', { description: 'Hace un momento' })],
  ['Con acción', () => toast('Proyecto archivado', { action: { label: 'Deshacer', onClick: () => toast('Restaurado') } })],
  ['Éxito', () => toast.success('Publicado')],
  ['Info', () => toast.info('Hay una versión nueva')],
  ['Aviso', () => toast.warning('Tu plan caduca pronto')],
  ['Error', () => toast.error('No se ha podido guardar')],
  ['Promesa', () => toast.promise(save(), { loading: 'Guardando…', success: 'Guardado', error: 'Error' })],
] as const
</script>

<template>
  <ShowcaseSection title="Sonner (toast)" group="Feedback">
    <div class="flex flex-wrap gap-3">
      <Button v-for="[label, show] in toasts" :key="label" variant="outline" @click="show()">{{ label }}</Button>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Progress" group="Feedback">
    <ShowcaseVariant v-for="value in [15, 60, 100]" :key="value" :label="`${value} %`">
      <Progress :model-value="value" :aria-label="`Progreso ${value} %`" />
    </ShowcaseVariant>
  </ShowcaseSection>

  <ShowcaseSection title="Skeleton" group="Feedback">
    <div class="grid gap-4 sm:grid-cols-2" aria-hidden="true">
      <div class="flex items-center gap-3">
        <Skeleton class="size-10 rounded-full" />
        <div class="flex-1 space-y-2">
          <Skeleton class="h-4 w-2/3" />
          <Skeleton class="h-4 w-1/2" />
        </div>
      </div>
      <Card>
        <CardHeader><Skeleton class="h-5 w-1/2" /></CardHeader>
        <CardContent class="space-y-2">
          <Skeleton class="h-24 w-full" />
          <Skeleton class="h-4 w-3/4" />
        </CardContent>
      </Card>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Alert" group="Feedback">
    <Alert>
      <AlertTitle>Información</AlertTitle>
      <AlertDescription>Alert neutro, sobre el color de card.</AlertDescription>
    </Alert>
    <Alert variant="destructive">
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>No se ha podido guardar la paleta.</AlertDescription>
    </Alert>
  </ShowcaseSection>
</template>

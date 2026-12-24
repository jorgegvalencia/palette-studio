<script setup lang="ts">
import { CircleCheck, Info, OctagonX, TriangleAlert } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { toastStates } from '@/lib/stateVariants'
import ShowcaseSection from '../ShowcaseSection.vue'
import ShowcaseVariant from '../ShowcaseVariant.vue'

const save = () => new Promise<void>((resolve) => setTimeout(resolve, 1500))

const toasts = [
  ['Simple', () => toast('Cambios guardados')],
  ['Con descripción', () => toast('Cambios guardados', { description: 'Hace un momento' })],
  ['Con acción', () => toast('Proyecto archivado', { action: { label: 'Deshacer', onClick: () => toast('Restaurado') } })],
  ['Promesa', () => toast.promise(save(), { loading: 'Guardando…', success: 'Guardado', error: 'Error' })],
] as const

// Cada estado lleva icono y texto para no depender solo del color.
const states = [
  { id: 'info', type: 'info', title: 'Información', text: 'Hay una versión nueva disponible.', icon: Info },
  { id: 'success', type: 'success', title: 'Publicado', text: 'Los cambios ya están visibles.', icon: CircleCheck },
  { id: 'warning', type: 'warning', title: 'Atención', text: 'Tu plan caduca en tres días.', icon: TriangleAlert },
  { id: 'danger', type: 'error', title: 'Error', text: 'No se ha podido guardar la paleta.', icon: OctagonX },
] as const

const usage = [
  { id: 'info', label: 'Sincronizando', value: 35 },
  { id: 'success', label: 'Copia completada', value: 100 },
  { id: 'warning', label: 'Almacenamiento casi lleno', value: 82 },
  { id: 'danger', label: 'Subida interrumpida', value: 55 },
] as const
</script>

<template>
  <ShowcaseSection title="Sonner (toast)" group="Feedback">
    <ShowcaseVariant label="Neutros">
      <div class="flex flex-wrap gap-3">
        <Button v-for="[label, show] in toasts" :key="label" variant="outline" @click="show()">{{ label }}</Button>
      </div>
    </ShowcaseVariant>
    <ShowcaseVariant label="Estados">
      <div class="flex flex-wrap gap-3">
        <Button
          v-for="state in states"
          :key="state.id"
          variant="outline"
          @click="toast[state.type](state.title, { description: state.text })"
        >
          <component :is="state.icon" /> {{ state.id }}
        </Button>
      </div>
    </ShowcaseVariant>
    <ShowcaseVariant label="Vista fija">
      <div class="max-w-sm space-y-2">
        <div class="bg-popover text-popover-foreground border-border flex items-center gap-2 rounded-2xl border p-4 text-sm shadow-lg">
          <CircleCheck class="size-4 shrink-0" />
          <div class="min-w-0 flex-1">
            <p class="font-medium">Cambios guardados</p>
            <p class="text-muted-foreground text-xs">Hace un momento</p>
          </div>
          <Button size="xs">Deshacer</Button>
        </div>
        <div
          v-for="state in states"
          :key="state.id"
          class="flex items-center gap-2 rounded-2xl border p-4 text-sm shadow-lg"
          :class="toastStates[state.type]"
        >
          <component :is="state.icon" class="size-4 shrink-0" />
          <p class="min-w-0 flex-1 font-medium">{{ state.title }}</p>
        </div>
      </div>
    </ShowcaseVariant>
  </ShowcaseSection>

  <ShowcaseSection title="Progress" group="Feedback">
    <ShowcaseVariant v-for="value in [15, 60, 100]" :key="value" :label="`${value} %`">
      <Progress :model-value="value" :aria-label="`Progreso ${value} %`" />
    </ShowcaseVariant>
    <ShowcaseVariant v-for="item in usage" :key="item.id" :label="`${item.id}: ${item.label}, ${item.value} %`">
      <Progress :model-value="item.value" :variant="item.id" :aria-label="item.label" />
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
    <ShowcaseVariant label="Neutro y destructivo">
      <div class="space-y-3">
        <Alert>
          <AlertTitle>Información</AlertTitle>
          <AlertDescription>Alert neutro, sobre el color de card.</AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>No se ha podido guardar la paleta.</AlertDescription>
        </Alert>
      </div>
    </ShowcaseVariant>
    <ShowcaseVariant label="Estados, suaves">
      <div class="space-y-3">
        <Alert v-for="state in states" :key="state.id" :variant="`${state.id}-subtle`">
          <component :is="state.icon" />
          <AlertTitle>{{ state.title }}</AlertTitle>
          <AlertDescription>{{ state.text }}</AlertDescription>
        </Alert>
      </div>
    </ShowcaseVariant>
    <ShowcaseVariant label="Estados, sólidos">
      <div class="space-y-3">
        <Alert v-for="state in states" :key="state.id" :variant="state.id">
          <component :is="state.icon" />
          <AlertTitle>{{ state.title }}</AlertTitle>
          <AlertDescription>{{ state.text }}</AlertDescription>
        </Alert>
      </div>
    </ShowcaseVariant>
  </ShowcaseSection>
</template>

<script setup lang="ts">
import { CircleCheck, Info, OctagonX, Sparkles, TriangleAlert } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import ShowcaseSection from './ShowcaseSection.vue'

// Cada estado lleva icono y texto para no depender solo del color.
const states = [
  { id: 'info', title: 'Información', text: 'Hay una nueva versión disponible.', icon: Info, toast: '!bg-info-subtle !text-info-subtle-foreground !border-info' },
  { id: 'success', title: 'Todo correcto', text: 'Los cambios se han publicado.', icon: CircleCheck, toast: '!bg-success-subtle !text-success-subtle-foreground !border-success' },
  { id: 'warning', title: 'Atención', text: 'Tu plan caduca en tres días.', icon: TriangleAlert, toast: '!bg-warning-subtle !text-warning-subtle-foreground !border-warning' },
  { id: 'danger', title: 'Error', text: 'No se ha podido procesar el pago.', icon: OctagonX, toast: '!bg-destructive-subtle !text-destructive-subtle-foreground !border-destructive' },
  { id: 'magic', title: 'Sugerencia automática', text: 'He preparado un borrador para ti.', icon: Sparkles, toast: '!bg-magic-subtle !text-magic-subtle-foreground !border-magic' },
] as const

function notify(state: (typeof states)[number]) {
  // Sonner pinta la descripción en gris; aquí tiene que heredar el color del estado.
  toast(state.title, { description: state.text, class: `${state.toast} [&_[data-description]]:!text-current` })
}
</script>

<template>
  <div class="space-y-10">
    <ShowcaseSection
      v-for="state in states"
      :key="state.id"
      :title="state.id"
      :hint="`--brand-${state.id} y --brand-${state.id}-subtle`"
    >
      <div class="flex flex-wrap items-center gap-3">
        <Button :variant="state.id"><component :is="state.icon" /> Sólido</Button>
        <Button :variant="`${state.id}-subtle`"><component :is="state.icon" /> Suave</Button>
        <Badge :variant="state.id"><component :is="state.icon" /> Sólido</Badge>
        <Badge :variant="`${state.id}-subtle`"><component :is="state.icon" /> Suave</Badge>
        <Button variant="outline" @click="notify(state)">Lanzar toast</Button>
      </div>
      <Alert :variant="state.id">
        <component :is="state.icon" />
        <AlertTitle>{{ state.title }}</AlertTitle>
        <AlertDescription>{{ state.text }}</AlertDescription>
      </Alert>
      <Alert :variant="`${state.id}-subtle`">
        <component :is="state.icon" />
        <AlertTitle>{{ state.title }}</AlertTitle>
        <AlertDescription>{{ state.text }}</AlertDescription>
      </Alert>
    </ShowcaseSection>

    <ShowcaseSection title="Degradado magic" hint="--brand-magic-gradient-from y --brand-magic-gradient-to">
      <div class="flex flex-wrap items-center gap-3">
        <Button variant="magic-gradient"><Sparkles /> Generar con IA</Button>
        <Badge variant="magic-gradient"><Sparkles /> Nuevo</Badge>
      </div>
      <Alert variant="magic-gradient">
        <Sparkles />
        <AlertTitle>Asistente</AlertTitle>
        <AlertDescription>Deja que proponga una primera versión.</AlertDescription>
      </Alert>
    </ShowcaseSection>
  </div>
</template>

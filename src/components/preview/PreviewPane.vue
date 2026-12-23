<script setup lang="ts">
import { Columns2, Columns3, Square } from '@lucide/vue'
import { computed, ref, useTemplateRef, watch, type Component } from 'vue'
import ChartsDemo from '@/components/showcase/ChartsDemo.vue'
import SidebarDemo from '@/components/showcase/SidebarDemo.vue'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useTheme } from '@/composables/useTheme'
import { useWorkspace } from '@/composables/useWorkspace'
import { elementsUsing } from '@/preview/probe'
import { specimensFor, type SpecimenId } from '@/preview/specimens'
import { affectedVariables, dependentVariables, directUsers } from '@/tokens/dependencies'
import ActionsSpecimen from './specimens/ActionsSpecimen.vue'
import AlertsSpecimen from './specimens/AlertsSpecimen.vue'
import BadgesSpecimen from './specimens/BadgesSpecimen.vue'
import ButtonsSpecimen from './specimens/ButtonsSpecimen.vue'
import CardSpecimen from './specimens/CardSpecimen.vue'
import ChatSpecimen from './specimens/ChatSpecimen.vue'
import ContentSpecimen from './specimens/ContentSpecimen.vue'
import ControlsSpecimen from './specimens/ControlsSpecimen.vue'
import DatesSpecimen from './specimens/DatesSpecimen.vue'
import ElevationSpecimen from './specimens/ElevationSpecimen.vue'
import FeedbackSpecimen from './specimens/FeedbackSpecimen.vue'
import FormSpecimen from './specimens/FormSpecimen.vue'
import LayoutSpecimen from './specimens/LayoutSpecimen.vue'
import NavigationSpecimen from './specimens/NavigationSpecimen.vue'
import OverlaysSpecimen from './specimens/OverlaysSpecimen.vue'
import StatesSpecimen from './specimens/StatesSpecimen.vue'
import SurfacesSpecimen from './specimens/SurfacesSpecimen.vue'
import TableSpecimen from './specimens/TableSpecimen.vue'
import TypographySpecimen from './specimens/TypographySpecimen.vue'

const COMPONENTS: Record<SpecimenId, Component> = {
  buttons: ButtonsSpecimen,
  badges: BadgesSpecimen,
  actions: ActionsSpecimen,
  form: FormSpecimen,
  controls: ControlsSpecimen,
  dates: DatesSpecimen,
  navigation: NavigationSpecimen,
  content: ContentSpecimen,
  feedback: FeedbackSpecimen,
  chat: ChatSpecimen,
  card: CardSpecimen,
  surfaces: SurfacesSpecimen,
  alerts: AlertsSpecimen,
  table: TableSpecimen,
  overlays: OverlaysSpecimen,
  states: StatesSpecimen,
  charts: ChartsDemo,
  sidebar: SidebarDemo,
  typography: TypographySpecimen,
  layout: LayoutSpecimen,
  elevation: ElevationSpecimen,
}

const { section, category, selectedToken, columns, group, tokens, references } = useWorkspace()
const { theme } = useTheme()

const affectedBy = (list: string[]) => [...new Set(list.flatMap((token) => affectedVariables(references.value, token)))]

const specimens = computed(() => specimensFor(affectedBy(tokens.value)))
const isolated = computed(() => (selectedToken.value ? affectedBy([selectedToken.value]) : null))

// De momento solo los colores se marcan elemento a elemento.
const list = useTemplateRef<HTMLElement>('list')
const marked = ref(new Set<string>())
// En texto, para no repetir la detección mientras se ajusta un color y las variables no cambian.
const probed = computed(() =>
  category.value === 'color' && selectedToken.value
    ? dependentVariables(references.value, selectedToken.value).join(' ')
    : '',
)

watch(
  [probed, () => specimens.value.map((specimen) => specimen.id).join(' ')],
  () => {
    const root = list.value
    if (!root) return
    for (const element of root.querySelectorAll('[data-affected]')) element.removeAttribute('data-affected')
    // Se excluyen los títulos de cada ejemplo.
    const candidates = [...root.querySelectorAll('[data-specimen] > :not(h3), [data-specimen] > :not(h3) *')]
    const found = elementsUsing(candidates, probed.value ? probed.value.split(' ') : [])
    for (const element of found) element.setAttribute('data-affected', '')
    marked.value = new Set(found.map((element) => element.closest<HTMLElement>('[data-specimen]')!.dataset.specimen!))
  },
  { flush: 'post', immediate: true },
)

// Lo declarado cubre además lo que no se puede detectar, como los estados hover.
const hits = computed(
  () => new Set([...(isolated.value ? specimensFor(isolated.value).map((specimen) => specimen.id) : []), ...marked.value]),
)
// Sin ningún ejemplo afectado no se atenúa nada: se avisa.
const isolating = computed(() => hits.value.size > 0)

// En una columna se limita el ancho para que los controles no se estiren.
const COLUMN_CLASSES = {
  1: 'mx-auto max-w-md',
  2: 'columns-[2_16rem]',
  3: 'columns-[3_12rem]',
} as const

const setColumns = (value: unknown) => {
  if (value === '1' || value === '2' || value === '3') columns.value = Number(value) as 1 | 2 | 3
}

/** En las primitivas, qué semánticas pasan el cambio a los ejemplos. */
const users = computed(() => {
  if (section.value !== 'primitives') return null
  const list = selectedToken.value ? [selectedToken.value] : tokens.value
  return [...new Set(list.flatMap((token) => directUsers(references.value, token)))]
})
</script>

<template>
  <section aria-label="Elementos afectados" class="bg-background flex min-h-0 min-w-0 flex-1 flex-col">
    <div class="editor-chrome shrink-0 space-y-1 border-b px-4 py-2">
      <div class="flex min-h-7 flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h2 class="text-sm font-semibold">Afectados por «{{ group?.title }}»</h2>
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          :spacing="0"
          aria-label="Columnas de ejemplos"
          :model-value="String(columns)"
          @update:model-value="setColumns"
        >
          <ToggleGroupItem value="1" aria-label="1 columna" title="1 columna"><Square /></ToggleGroupItem>
          <ToggleGroupItem value="2" aria-label="2 columnas" title="2 columnas"><Columns2 /></ToggleGroupItem>
          <ToggleGroupItem value="3" aria-label="3 columnas" title="3 columnas"><Columns3 /></ToggleGroupItem>
        </ToggleGroup>
      </div>
      <p class="text-muted-foreground h-4 truncate text-xs" aria-live="polite">
        <template v-if="selectedToken && !isolating">Ningún ejemplo usa <code>{{ selectedToken }}</code>.</template>
        <template v-else-if="selectedToken">Aislando <code>{{ selectedToken }}</code></template>
        <template v-else>Haz clic en un token para aislar sus elementos.</template>
      </p>
      <!-- Altura fija para que la lista de ejemplos no se mueva al seleccionar tokens. -->
      <p v-if="users" class="text-muted-foreground h-5 truncate text-xs" :title="users.join(', ')">
        <template v-if="users.length">Usado por <code>{{ users.join(', ') }}</code></template>
        <template v-else>Ningún token semántico lo usa en el tema {{ theme === 'light' ? 'claro' : 'oscuro' }}.</template>
      </p>
    </div>
    <div class="relative min-h-0 flex-1 overflow-y-auto p-4 [scrollbar-gutter:stable]">
      <p v-if="!specimens.length" class="text-muted-foreground text-sm">
        Ningún elemento cambia con estos tokens. Asígnalos a una semántica para verlos aquí.
      </p>
      <!-- Mosaico, porque las alturas son muy distintas. El ancho mínimo reduce columnas si no caben. -->
      <div ref="list" class="gap-8" :class="COLUMN_CLASSES[columns]">
        <article
          v-for="specimen in specimens"
          :key="specimen.id"
          :data-specimen="specimen.id"
          class="mb-10 break-inside-avoid transition-opacity motion-reduce:transition-none"
          :class="isolating && !hits.has(specimen.id) ? 'opacity-25' : ''"
        >
          <h3 class="text-muted-foreground pb-2 text-xs font-semibold uppercase">{{ specimen.title }}</h3>
          <component :is="COMPONENTS[specimen.id]" />
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ChevronDown, ChevronUp } from '@lucide/vue'
import { computed, nextTick, onMounted, ref, shallowRef, useTemplateRef, watch } from 'vue'
import SectionNav from '@/components/layout/SectionNav.vue'
import ColorTokens from '@/components/showcase/ColorTokens.vue'
import ComponentShowcase from '@/components/showcase/ComponentShowcase.vue'
import DashboardExample from '@/components/showcase/examples/DashboardExample.vue'
import SettingsExample from '@/components/showcase/examples/SettingsExample.vue'
import StatesShowcase from '@/components/showcase/StatesShowcase.vue'
import SystemPreview from '@/components/showcase/SystemPreview.vue'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useTheme } from '@/composables/useTheme'
import { useWorkspace } from '@/composables/useWorkspace'
import { elementsUsing } from '@/preview/probe'
import { dependentVariables } from '@/tokens/dependencies'

const { tab, category, selectedToken, highlight, onlyAffected, references } = useWorkspace()
const { theme } = useTheme()

const content = useTemplateRef<HTMLElement>('content')

// En texto, para no repetir la detección mientras se ajusta un color y las variables no cambian.
// De momento solo los colores se marcan elemento a elemento.
const probed = computed(() =>
  highlight.value && category.value === 'color' && selectedToken.value
    ? dependentVariables(references.value, selectedToken.value).join(' ')
    : '',
)

/** Secciones (o elementos sueltos, donde no hay secciones) que usan el token. */
const hits = shallowRef<Element[]>([])
const current = ref(-1)

function mark() {
  const root = content.value
  if (!root) return
  for (const element of root.querySelectorAll('[data-affected]')) element.removeAttribute('data-affected')
  for (const element of root.querySelectorAll('[data-unaffected]')) element.removeAttribute('data-unaffected')
  current.value = -1
  const panel = root.querySelector('[role="tabpanel"][data-state="active"]')
  if (!panel || !probed.value) {
    hits.value = []
    return
  }
  const candidates = [...panel.querySelectorAll('*')].filter((element) => !element.closest('[data-heading]'))
  const found = elementsUsing(candidates, probed.value.split(' '))
  for (const element of found) element.setAttribute('data-affected', '')
  hits.value = [...new Set(found.map((element) => element.closest('[data-section]') ?? element))]
  if (!onlyAffected.value || !found.length) return
  for (const section of panel.querySelectorAll('[data-section]')) {
    if (!hits.value.includes(section)) section.setAttribute('data-unaffected', '')
  }
}

// `nextTick` para que la pestaña recién elegida ya esté pintada.
watch([probed, tab, theme, onlyAffected], () => nextTick(mark), { flush: 'post' })
onMounted(mark)

function step(direction: 1 | -1) {
  const total = hits.value.length
  if (!total) return
  current.value = current.value < 0 && direction < 0 ? total - 1 : (current.value + direction + total) % total
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  hits.value[current.value]!.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

const status = computed(() => {
  if (category.value !== 'color') return 'Solo se resaltan los colores.'
  if (!selectedToken.value) return 'Elige un token del panel.'
  const total = hits.value.length
  if (!total) return 'Nada en esta pestaña lo usa.'
  const position = current.value < 0 ? '' : `${current.value + 1} de `
  return `${position}${total} ${total === 1 ? 'componente' : 'componentes'}`
})
</script>

<template>
  <main class="@container flex min-h-0 min-w-0 flex-1 flex-col">
    <Tabs v-model="tab" class="min-h-0 flex-1 gap-0">
      <div class="editor-chrome bg-background flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-b px-4 py-2">
        <TabsList class="max-w-full justify-start overflow-x-auto">
          <TabsTrigger value="components">Componentes</TabsTrigger>
          <TabsTrigger value="states">Estados</TabsTrigger>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="settings">Ajustes</TabsTrigger>
          <TabsTrigger value="system">Sistema</TabsTrigger>
        </TabsList>
        <div class="flex items-center gap-2">
          <Switch id="highlight" v-model="highlight" />
          <Label for="highlight">Resaltar</Label>
        </div>
        <template v-if="highlight">
          <div class="flex items-center gap-2">
            <Switch id="only-affected" v-model="onlyAffected" />
            <Label for="only-affected">Solo afectados</Label>
          </div>
          <div class="flex items-center gap-1">
            <p class="text-muted-foreground text-xs" aria-live="polite">{{ status }}</p>
            <template v-if="hits.length">
              <Button variant="ghost" size="icon-xs" aria-label="Componente anterior" @click="step(-1)"><ChevronUp /></Button>
              <Button variant="ghost" size="icon-xs" aria-label="Componente siguiente" @click="step(1)"><ChevronDown /></Button>
            </template>
          </div>
        </template>
        <!-- Sin sitio para el índice lateral, se ofrece como desplegable. -->
        <SectionNav :container="content" compact class="ml-auto @3xl:hidden" />
      </div>

      <div ref="content" class="relative min-h-0 flex-1 overflow-y-auto p-6 [scrollbar-gutter:stable]">
        <div class="mx-auto flex max-w-3xl justify-center gap-8 @3xl:max-w-[61rem]">
          <div class="w-full max-w-3xl min-w-0">
            <TabsContent value="components"><ComponentShowcase /></TabsContent>
            <TabsContent value="states"><StatesShowcase /></TabsContent>
            <TabsContent value="dashboard"><DashboardExample /></TabsContent>
            <TabsContent value="settings"><SettingsExample /></TabsContent>
            <TabsContent value="system">
              <div class="space-y-10">
                <ColorTokens />
                <SystemPreview />
              </div>
            </TabsContent>
          </div>
          <!-- La columna se reserva siempre para que el contenido no salte entre pestañas. -->
          <div class="sticky top-0 hidden w-[11rem] shrink-0 self-start @3xl:block">
            <SectionNav :container="content" />
          </div>
        </div>
      </div>
    </Tabs>
  </main>
</template>

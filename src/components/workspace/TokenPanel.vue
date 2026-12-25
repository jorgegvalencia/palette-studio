<script setup lang="ts">
import { useMutationObserver } from '@vueuse/core'
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue'
import AddColorDialog from '@/components/editor/AddColorDialog.vue'
import BridgeRows from '@/components/editor/BridgeRows.vue'
import ScaleEditor from '@/components/editor/ScaleEditor.vue'
import SemanticRows from '@/components/editor/SemanticRows.vue'
import SystemBridge from '@/components/editor/SystemBridge.vue'
import SystemPrimitives from '@/components/editor/SystemPrimitives.vue'
import SystemSemantic from '@/components/editor/SystemSemantic.vue'
import TokenSearchResults from '@/components/workspace/TokenSearchResults.vue'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Input } from '@/components/ui/input'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useTheme } from '@/composables/useTheme'
import { useWorkspace } from '@/composables/useWorkspace'
import { useTokensStore } from '@/stores/tokens'
import { formatColor } from '@/tokens/color'
import { directUsers } from '@/tokens/dependencies'
import { STEPS } from '@/tokens/scale'
import { CATEGORIES, LAYERS, type Category, type Layer } from '@/workspace/groups'
import { searchTokens, tokenIndex, type TokenEntry } from '@/workspace/search'

const store = useTokensStore()
const { theme } = useTheme()
const { layer, category, selectedToken, groups, open, references } = useWorkspace()

const editor = useTemplateRef<HTMLElement>('editor')

const rowOf = (event: Event) => (event.target as HTMLElement).closest<HTMLElement>('[data-token]')

function pick(event: Event) {
  const row = rowOf(event)
  if (!row) return
  const token = row.dataset.token!
  // Usar un control de la fila la selecciona; solo un clic en el resto de la fila la deselecciona.
  const onControl = (event.target as HTMLElement).closest('button, input, select, textarea, a, label, [role="slider"]')
  selectedToken.value = selectedToken.value === token && !onControl ? null : token
}

/** Teclado: Intro o espacio sobre la propia fila, no sobre sus controles. */
function pickWithKey(event: KeyboardEvent) {
  if (event.target !== rowOf(event)) return
  event.preventDefault()
  pick(event)
}

// Las filas las pintan los editores de cada tipo; la marca se pone aquí para no repetirla en todos.
function markSelected() {
  for (const row of editor.value?.querySelectorAll<HTMLElement>('[data-token]') ?? []) {
    row.toggleAttribute('data-selected', row.dataset.token === selectedToken.value)
  }
}
watch(selectedToken, markSelected, { flush: 'post' })
// Al abrir un grupo aparecen filas nuevas.
useMutationObserver(editor, markSelected, { childList: true, subtree: true })

/** En las primitivas, qué semánticas pasan el cambio a los componentes. */
const users = computed(() =>
  layer.value === 'primitives' && selectedToken.value ? directUsers(references.value, selectedToken.value) : null,
)

const modified = (scale: string) => STEPS.some((step) => store.isPrimitiveModified(`${scale}-${step}`))

const query = ref('')
const searching = computed(() => query.value.trim() !== '')
const index = computed(() => tokenIndex(store.scaleNames, store.system.primitives))
const results = computed(() => searchTokens(index.value, query.value))

/** Lleva el panel hasta la variable y la deja seleccionada. */
async function goTo(entry: TokenEntry) {
  query.value = ''
  layer.value = entry.layer
  category.value = entry.category
  // Cambiar de capa o categoría limpia la selección: se pone después.
  await nextTick()
  open.value = [...new Set([...open.value, entry.group])]
  selectedToken.value = entry.token
  // Espera a que termine de desplegarse el grupo antes de colocar el scroll.
  setTimeout(() => {
    editor.value?.querySelector(`[data-token="${entry.token}"]`)?.scrollIntoView({ block: 'center' })
  }, 250)
}

function goToFirst() {
  if (results.value[0]) goTo(results.value[0])
}

const setLayer = (value: unknown) => {
  if (value) layer.value = value as Layer
}
const setCategory = (value: unknown) => {
  if (value) category.value = value as Category
}
const showScale = (scale: string) => {
  open.value = [...open.value, scale]
}
</script>

<template>
  <section
    ref="editor"
    aria-label="Editor de tokens"
    class="editor-chrome bg-background flex min-h-0 min-w-0 flex-1 flex-col lg:w-96 lg:flex-none lg:border-r"
    @click="pick"
    @keydown.enter="pickWithKey"
    @keydown.space="pickWithKey"
  >
    <div class="shrink-0 space-y-2 border-b px-4 py-3">
      <Input
        v-model="query"
        type="search"
        aria-label="Buscar variable"
        placeholder="Buscar variable…"
        class="h-8 font-mono text-xs"
        autocomplete="off"
        spellcheck="false"
        @keydown.enter="goToFirst"
        @keydown.esc="query = ''"
      />
      <template v-if="!searching">
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        :spacing="0"
        class="w-full"
        aria-label="Capa"
        :model-value="layer"
        @update:model-value="setLayer"
      >
        <ToggleGroupItem v-for="item in LAYERS" :key="item.id" :value="item.id" class="flex-1">{{ item.label }}</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        type="single"
        size="sm"
        class="w-full"
        aria-label="Categoría"
        :model-value="category"
        @update:model-value="setCategory"
      >
        <ToggleGroupItem
          v-for="item in CATEGORIES"
          :key="item.id"
          :value="item.id"
          class="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground flex-1"
        >
          {{ item.label }}
        </ToggleGroupItem>
      </ToggleGroup>
      <p v-if="layer === 'semantic' && category === 'color'" class="text-muted-foreground text-xs">
        Editando el tema <strong>{{ theme === 'light' ? 'claro' : 'oscuro' }}</strong>. Cámbialo desde la barra superior.
      </p>
      <p v-if="users" class="text-muted-foreground truncate text-xs" :title="users.join(', ')">
        <template v-if="users.length">Usado por <code>{{ users.join(', ') }}</code></template>
        <template v-else>Ningún token semántico lo usa en el tema {{ theme === 'light' ? 'claro' : 'oscuro' }}.</template>
      </p>
      </template>
    </div>

    <div v-if="searching" class="min-h-0 flex-1 overflow-y-auto px-4 pb-4 [scrollbar-gutter:stable]">
      <TokenSearchResults :results="results" @select="goTo" />
    </div>

    <!-- La clave devuelve el scroll arriba al cambiar de capa o categoría. -->
    <div v-else :key="`${layer}:${category}`" class="relative min-h-0 flex-1 overflow-y-auto px-4 pb-4 [scrollbar-gutter:stable]">
      <Accordion v-model="open" type="multiple">
        <AccordionItem v-for="group in groups" :key="group.id" :value="group.id">
          <AccordionTrigger>
            <span class="flex min-w-0 flex-1 items-center justify-between gap-3 pr-2">
              <span class="wrap-anywhere">{{ group.title }}</span>
              <span v-if="group.kind === 'scale'" class="flex items-center gap-2">
                <span v-if="modified(group.scale)" title="Modificada" class="text-muted-foreground text-xs">●</span>
                <span class="flex h-3 w-24 overflow-hidden rounded-sm" aria-hidden="true">
                  <span
                    v-for="step in STEPS"
                    :key="step"
                    class="flex-1"
                    :style="{ backgroundColor: formatColor(store.primitives[`${group.scale}-${step}`]!) }"
                  />
                </span>
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <div class="px-1.5">
              <ScaleEditor v-if="group.kind === 'scale'" :scale="group.scale" />
              <SystemPrimitives v-else-if="group.kind === 'system-primitive'" :group="group.group" />
              <template v-else-if="group.kind === 'color'">
                <SemanticRows v-if="layer === 'semantic'" :names="group.names" bare />
                <BridgeRows v-else :variables="group.variables" bare />
              </template>
              <template v-else>
                <SystemSemantic v-if="layer === 'semantic'" :names="group.names" bare />
                <SystemBridge v-else :variables="group.variables" bare />
              </template>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <div v-if="layer === 'primitives' && category === 'color'" class="pt-3">
        <AddColorDialog @added="showScale" />
      </div>
    </div>
  </section>
</template>

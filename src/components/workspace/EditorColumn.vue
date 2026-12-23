<script setup lang="ts">
import { useTemplateRef, watchPostEffect } from 'vue'
import BridgeRows from '@/components/editor/BridgeRows.vue'
import ScaleEditor from '@/components/editor/ScaleEditor.vue'
import SemanticRows from '@/components/editor/SemanticRows.vue'
import SystemBridge from '@/components/editor/SystemBridge.vue'
import SystemPrimitives from '@/components/editor/SystemPrimitives.vue'
import SystemSemantic from '@/components/editor/SystemSemantic.vue'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useWorkspace } from '@/composables/useWorkspace'

const { section, category, layer, selectedToken, group } = useWorkspace()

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
watchPostEffect(() => {
  // Dependencias que vuelven a pintar las filas.
  void [group.value?.id, layer.value, section.value, category.value]
  for (const row of editor.value?.querySelectorAll<HTMLElement>('[data-token]') ?? []) {
    row.toggleAttribute('data-selected', row.dataset.token === selectedToken.value)
  }
})

const setLayer = (value: unknown) => {
  if (value === 'semantic' || value === 'bridge') layer.value = value
}
</script>

<template>
  <section
    v-if="group"
    aria-label="Editor de tokens"
    class="editor-chrome flex min-h-0 flex-1 flex-col lg:w-[22rem] lg:flex-none lg:border-r xl:w-96"
    ref="editor"
    @click="pick"
    @keydown.enter="pickWithKey"
    @keydown.space="pickWithKey"
  >
    <div class="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b px-4 py-2">
      <h2 class="text-sm font-semibold wrap-anywhere">{{ group.title }}</h2>
      <ToggleGroup
        v-if="section === 'usage'"
        type="single"
        variant="outline"
        size="sm"
        :spacing="0"
        aria-label="Capa"
        :model-value="layer"
        @update:model-value="setLayer"
      >
        <ToggleGroupItem value="semantic">Semánticas</ToggleGroupItem>
        <ToggleGroupItem value="bridge">Puente</ToggleGroupItem>
      </ToggleGroup>
    </div>
    <!-- La clave devuelve el scroll arriba al cambiar de grupo. -->
    <div :key="`${section}:${category}:${group.id}:${layer}`" class="relative min-h-0 flex-1 overflow-y-auto p-4 [scrollbar-gutter:stable]">
      <ScaleEditor v-if="group.kind === 'scale'" :scale="group.scale" />
      <SystemPrimitives v-else-if="group.kind === 'system-primitive'" :group="group.group" />
      <template v-else-if="group.kind === 'color'">
        <SemanticRows v-if="layer === 'semantic'" :names="group.names" />
        <BridgeRows v-else :variables="group.variables" />
      </template>
      <template v-else>
        <SystemSemantic v-if="layer === 'semantic'" :names="group.names" />
        <SystemBridge v-else :variables="group.variables" />
      </template>
    </div>
  </section>
</template>

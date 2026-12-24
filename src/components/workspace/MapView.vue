<script setup lang="ts">
import { Minus, Plus } from '@lucide/vue'
import { computed, ref, shallowRef, useTemplateRef } from 'vue'
import { Button } from '@/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useTheme } from '@/composables/useTheme'
import { useWorkspace } from '@/composables/useWorkspace'
import { useTokensStore } from '@/stores/tokens'
import { formatColor } from '@/tokens/color'
import { resolveSemantic, type SemanticName } from '@/tokens/semantic'
import { buildGraph, chainOf, type GraphNode } from '@/workspace/graph'
import { CATEGORIES, type Category } from '@/workspace/groups'

const NODE_WIDTH = 264
const NODE_HEIGHT = 28
const ROW = 36
const GAP = 120
const HEADER = 32
const PADDING = 16

const store = useTokensStore()
const { theme } = useTheme()
const { category, references } = useWorkspace()

const graph = computed(() => buildGraph(category.value, references.value, store.scaleNames, store.system.primitives))

const x = (layer: number) => PADDING + layer * (NODE_WIDTH + GAP)
const y = (row: number) => PADDING + HEADER + row * ROW
const width = x(2) + NODE_WIDTH + PADDING
const height = computed(() => y(graph.value.rows) + PADDING)

const picked = ref<string | null>(null)
const hovered = ref<string | null>(null)
const focus = computed(() => hovered.value ?? picked.value)
const chain = computed(() =>
  focus.value && graph.value.nodes.some((node) => node.id === focus.value) ? chainOf(graph.value.edges, focus.value) : null,
)

const paths = computed(() => {
  const nodes = new Map(graph.value.nodes.map((node) => [node.id, node]))
  return graph.value.edges.map(([from, to]) => {
    const a = nodes.get(from)!
    const b = nodes.get(to)!
    const x1 = x(a.layer) + NODE_WIDTH
    const x2 = x(b.layer)
    const y1 = y(a.row) + NODE_HEIGHT / 2
    const y2 = y(b.row) + NODE_HEIGHT / 2
    // La curva se resuelve en el primer hueco; si salta una columna, sigue recta por detrás.
    const bend = x1 + GAP
    const curve = `M ${x1} ${y1} C ${x1 + GAP / 2} ${y1}, ${bend - GAP / 2} ${y2}, ${bend} ${y2} L ${x2 - 2} ${y2}`
    return { id: `${from} ${to}`, d: curve, active: chain.value ? chain.value.has(from) && chain.value.has(to) : false }
  })
})

/** Color que acaba pintando una variable, siguiendo sus referencias hasta la primitiva. */
function colorOf(id: string): string {
  if (id.startsWith('--p-')) {
    const color = store.primitives[id.slice(4) as keyof typeof store.primitives]
    return color ? formatColor(color) : 'transparent'
  }
  const target = references.value.get(id)![0]
  if (target) return colorOf(target)
  // Sin referencia: una semántica con color libre.
  return formatColor(resolveSemantic(store.primitives, store.semantic[theme.value][id.slice('--brand-'.length) as SemanticName]))
}
const swatch = (node: GraphNode) =>
  node.id === '--magic-gradient'
    ? `linear-gradient(135deg, ${references.value.get(node.id)!.map(colorOf).join(', ')})`
    : colorOf(node.id)

const LAYERS = ['Primitivas', 'Semánticas', 'Puente (shadcn)']

// Zoom y arrastre del lienzo.
const zoom = ref(1)
const zoomBy = (step: number) => {
  zoom.value = Math.min(1.5, Math.max(0.5, Math.round((zoom.value + step) * 10) / 10))
}

const canvas = useTemplateRef<HTMLElement>('canvas')
const drag = shallowRef<{ x: number, y: number, left: number, top: number, moved: boolean } | null>(null)

function startDrag(event: PointerEvent) {
  // En táctil ya desplaza el navegador; sobre un nodo manda el clic.
  if (event.pointerType !== 'mouse' || event.button !== 0 || (event.target as HTMLElement).closest('button')) return
  const element = canvas.value!
  element.setPointerCapture(event.pointerId)
  drag.value = { x: event.clientX, y: event.clientY, left: element.scrollLeft, top: element.scrollTop, moved: false }
}
function moveDrag(event: PointerEvent) {
  const start = drag.value
  if (!start) return
  const dx = event.clientX - start.x
  const dy = event.clientY - start.y
  if (Math.abs(dx) + Math.abs(dy) > 3) start.moved = true
  canvas.value!.scrollTo(start.left - dx, start.top - dy)
}
function endDrag() {
  // Un clic en el fondo, sin arrastrar, quita la selección.
  if (drag.value && !drag.value.moved) picked.value = null
  drag.value = null
}

const setCategory = (value: unknown) => {
  if (!value) return
  category.value = value as Category
  picked.value = null
  canvas.value?.scrollTo(0, 0)
}
const toggle = (id: string) => {
  picked.value = picked.value === id ? null : id
}
</script>

<template>
  <main class="editor-chrome flex min-h-0 min-w-0 flex-1 flex-col">
    <div class="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b px-4 py-2">
      <div class="flex flex-wrap items-center gap-3">
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          :spacing="0"
          aria-label="Categoría"
          :model-value="category"
          @update:model-value="setCategory"
        >
          <ToggleGroupItem v-for="item in CATEGORIES" :key="item.id" :value="item.id">{{ item.label }}</ToggleGroupItem>
        </ToggleGroup>
        <p class="text-muted-foreground text-xs">
          Tema {{ theme === 'light' ? 'claro' : 'oscuro' }}. Haz clic en un nodo para fijar su cadena.
        </p>
      </div>
      <div class="flex items-center gap-1">
        <Button variant="outline" size="icon-sm" aria-label="Alejar" :disabled="zoom <= 0.5" @click="zoomBy(-0.1)"><Minus /></Button>
        <Button variant="ghost" size="sm" class="w-14 tabular-nums" title="Volver al 100 %" @click="zoom = 1">
          {{ Math.round(zoom * 100) }}%
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="Acercar" :disabled="zoom >= 1.5" @click="zoomBy(0.1)"><Plus /></Button>
      </div>
    </div>

    <div
      ref="canvas"
      class="bg-muted/30 relative min-h-0 flex-1 overflow-auto"
      :class="drag ? 'cursor-grabbing select-none' : 'cursor-grab'"
      @pointerdown="startDrag"
      @pointermove="moveDrag"
      @pointerup="endDrag"
      @pointercancel="drag = null"
      @keydown.esc="picked = null"
    >
      <!-- El envoltorio tiene el tamaño ya escalado, para que el scroll llegue justo hasta el final. -->
      <div class="relative mx-auto overflow-hidden" :style="{ width: `${width * zoom}px`, height: `${height * zoom}px` }">
        <div class="absolute top-0 left-0 origin-top-left" :style="{ width: `${width}px`, height: `${height}px`, transform: `scale(${zoom})` }">
          <h2
            v-for="(title, layer) in LAYERS"
            :key="title"
            class="text-muted-foreground absolute text-xs font-semibold uppercase"
            :style="{ left: `${x(layer)}px`, top: `${PADDING}px` }"
          >
            {{ title }}
          </h2>
          <svg class="pointer-events-none absolute inset-0" :width="width" :height="height" aria-hidden="true">
            <defs>
              <marker id="map-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 0 L 8 4 L 0 8 z" class="fill-muted-foreground" />
              </marker>
              <marker id="map-arrow-active" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 0 L 8 4 L 0 8 z" class="fill-foreground" />
              </marker>
            </defs>
            <path
              v-for="path in paths"
              :key="path.id"
              :d="path.d"
              fill="none"
              :class="path.active ? 'stroke-foreground stroke-2' : ['stroke-muted-foreground', chain ? 'opacity-15' : 'opacity-60']"
              :marker-end="path.active ? 'url(#map-arrow-active)' : 'url(#map-arrow)'"
            />
          </svg>
          <button
            v-for="node in graph.nodes"
            :key="node.id"
            type="button"
            :data-node="node.id"
            :aria-pressed="picked === node.id"
            :title="node.id"
            class="bg-card text-card-foreground focus-visible:ring-ring/50 aria-pressed:border-foreground absolute flex cursor-pointer items-center gap-2 rounded-md border px-2 text-left shadow-xs outline-none transition-opacity focus-visible:ring-3 motion-reduce:transition-none"
            :class="{ 'opacity-25': chain && !chain.has(node.id), 'border-foreground': chain?.has(node.id) }"
            :style="{ left: `${x(node.layer)}px`, top: `${y(node.row)}px`, width: `${NODE_WIDTH}px`, height: `${NODE_HEIGHT}px` }"
            @click="toggle(node.id)"
            @pointerenter="hovered = node.id"
            @pointerleave="hovered = null"
            @focus="hovered = node.id"
            @blur="hovered = null"
          >
            <span v-if="category === 'color'" class="size-4 shrink-0 rounded-sm border" :style="{ background: swatch(node) }" />
            <code class="truncate text-xs">{{ node.id }}</code>
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

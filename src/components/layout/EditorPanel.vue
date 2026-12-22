<script setup lang="ts">
import { computed, ref } from 'vue'
import BridgeTab from '@/components/editor/BridgeTab.vue'
import { CATEGORIES, type Category } from '@/components/editor/categories'
import PrimitivesTab from '@/components/editor/PrimitivesTab.vue'
import SemanticTab from '@/components/editor/SemanticTab.vue'
import SystemBridge from '@/components/editor/SystemBridge.vue'
import SystemPrimitives from '@/components/editor/SystemPrimitives.vue'
import SystemSemantic from '@/components/editor/SystemSemantic.vue'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useTokensStore } from '@/stores/tokens'
import type { ColorFormat } from '@/tokens/color'

const store = useTokensStore()
const selected = ref<Category>('color')

// ToggleGroup permite desmarcar; se ignora para que siempre haya una opción.
const category = computed({
  get: () => selected.value,
  set: (value: Category | undefined) => {
    if (value) selected.value = value
  },
})
const format = computed({
  get: () => store.format,
  set: (value: ColorFormat | undefined) => {
    if (value) store.format = value
  },
})
</script>

<template>
  <aside
    aria-label="Editor de tokens"
    class="editor-chrome flex h-[45dvh] w-full shrink-0 flex-col overflow-hidden border-b md:my-4 md:ml-(--page-gutter) md:h-auto md:w-96 md:rounded-xl md:border"
  >
    <Tabs default-value="primitives" class="min-h-0 flex-1 gap-0">
      <!-- Reserva el mismo hueco de scroll que el contenido para que queden alineados. -->
      <div class="shrink-0 space-y-3 overflow-hidden border-b p-4 [scrollbar-gutter:stable]">
        <ToggleGroup v-model="category" type="single" variant="outline" size="sm" class="w-full" aria-label="Categoría">
          <ToggleGroupItem v-for="item in CATEGORIES" :key="item.id" :value="item.id" class="flex-1">
            {{ item.label }}
          </ToggleGroupItem>
        </ToggleGroup>
        <div v-if="category === 'color'" class="flex items-center justify-between">
          <span id="format-label" class="text-sm">Formato de color</span>
          <ToggleGroup v-model="format" type="single" variant="outline" size="sm" aria-labelledby="format-label">
            <ToggleGroupItem value="hsl">HSL</ToggleGroupItem>
            <ToggleGroupItem value="hex">HEX</ToggleGroupItem>
          </ToggleGroup>
        </div>
        <TabsList class="w-full">
          <TabsTrigger value="primitives">Primitivas</TabsTrigger>
          <TabsTrigger value="semantic">Semánticas</TabsTrigger>
          <TabsTrigger value="bridge">Puente</TabsTrigger>
        </TabsList>
      </div>
      <!-- La clave devuelve el scroll arriba al cambiar de categoría. -->
      <TabsContent
        :key="`primitives-${category}`"
        value="primitives"
        class="min-h-0 overflow-y-auto px-4 py-3 [scrollbar-gutter:stable]"
      >
        <PrimitivesTab v-if="category === 'color'" />
        <SystemPrimitives v-else :category="category" />
      </TabsContent>
      <TabsContent
        :key="`semantic-${category}`"
        value="semantic"
        class="min-h-0 overflow-y-auto px-4 py-3 [scrollbar-gutter:stable]"
      >
        <SemanticTab v-if="category === 'color'" />
        <SystemSemantic v-else :category="category" />
      </TabsContent>
      <TabsContent
        :key="`bridge-${category}`"
        value="bridge"
        class="min-h-0 overflow-y-auto px-4 py-3 [scrollbar-gutter:stable]"
      >
        <BridgeTab v-if="category === 'color'" />
        <SystemBridge v-else :category="category" />
      </TabsContent>
    </Tabs>
  </aside>
</template>

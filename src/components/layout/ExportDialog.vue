<script setup lang="ts">
import { Copy, Download } from '@lucide/vue'
import { computed, ref } from 'vue'
import ExportSelection from '@/components/layout/ExportSelection.vue'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { copyText } from '@/composables/useCopy'
import shadcnVariantsCss from '@/shadcn-variants.css?raw'
import { useTokensStore } from '@/stores/tokens'
import appCss from '@/style.css?raw'
import type { ColorFormat } from '@/tokens/color'
import { buildExportCss } from '@/tokens/export'
import { exportCatalog } from '@/workspace/exportCatalog'

const FORMATS: { value: ColorFormat, label: string }[] = [
  { value: 'hex', label: 'HEX' },
  { value: 'hsl', label: 'HSL' },
  { value: 'oklch', label: 'OKLCH' },
]

const store = useTokensStore()
const open = ref(false)
const format = ref<ColorFormat>(store.format)

// Cada apertura parte del formato que se está viendo en el editor.
function setOpen(value: boolean) {
  if (value) format.value = store.format
  open.value = value
}

// La selección se conserva mientras la app siga abierta.
const excluded = ref(new Set<string>())
const catalog = computed(() => exportCatalog(store.scaleNames, store.system.primitives))
const items = computed(() => catalog.value.flatMap((category) => category.groups.flatMap((group) => group.items)))
const selected = computed(() => items.value.filter((item) => !excluded.value.has(item.id)))
const partial = computed(() => selected.value.length < items.value.length)
const empty = computed(() => selected.value.length === 0)

const css = computed(() =>
  open.value && !empty.value
    ? buildExportCss(
        { primitives: store.primitives, semantic: store.semantic, bridge: store.bridge, system: store.system },
        format.value,
        { app: appCss, variants: shadcnVariantsCss },
        partial.value ? selected.value.flatMap((item) => item.variables) : undefined,
      )
    : '',
)

function download() {
  const url = URL.createObjectURL(new Blob([css.value], { type: 'text/css' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'style.css'
  link.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <Dialog :open="open" @update:open="setOpen">
    <DialogTrigger as-child>
      <Button size="sm">Exportar</Button>
    </DialogTrigger>
    <DialogContent class="editor-chrome bg-popover grid-cols-[minmax(0,1fr)] max-h-[90dvh] overflow-y-auto sm:max-w-4xl">
      <DialogHeader>
        <DialogTitle>Exportar CSS para shadcn-vue</DialogTitle>
        <DialogDescription>
          Sustituye todo el contenido de la hoja principal de tu proyecto (normalmente
          <code>src/style.css</code>) por este CSS.
        </DialogDescription>
      </DialogHeader>
      <div class="grid min-w-0 gap-4 md:grid-cols-[15rem_minmax(0,1fr)]">
        <ExportSelection
          v-model:excluded="excluded"
          :catalog="catalog"
          class="max-h-48 overflow-y-auto pr-1 md:max-h-[calc(50dvh+2.5rem)]"
        />
        <div class="min-w-0 space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <ToggleGroup
              type="single"
              variant="outline"
              size="sm"
              :spacing="0"
              aria-label="Formato de color"
              :model-value="format"
              @update:model-value="(value) => value && (format = value as ColorFormat)"
            >
              <ToggleGroupItem
                v-for="item in FORMATS"
                :key="item.value"
                :value="item.value"
                class="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
              >
                {{ item.label }}
              </ToggleGroupItem>
            </ToggleGroup>
            <div class="flex gap-2">
              <Button variant="outline" size="sm" :disabled="empty" @click="download">
                <Download /> Descargar
              </Button>
              <Button size="sm" :disabled="empty" @click="copyText(css, 'CSS copiado')">
                <Copy /> Copiar
              </Button>
            </div>
          </div>
          <pre
            tabindex="0"
            aria-label="CSS exportado"
            class="bg-muted h-[50dvh] overflow-auto rounded-md border p-3 text-xs"
          ><code>{{ empty ? 'Marca al menos un token para exportar.' : css }}</code></pre>
          <p v-if="partial && !empty" class="text-muted-foreground text-xs">
            Selección parcial: se incluyen también las primitivas y variables puente necesarias, pero los
            componentes de shadcn-vue que usen algo sin marcar no se verán igual.
          </p>
        </div>
      </div>
    </DialogContent>
  </Dialog>
</template>

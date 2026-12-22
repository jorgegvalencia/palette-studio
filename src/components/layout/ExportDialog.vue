<script setup lang="ts">
import { Copy, Download } from '@lucide/vue'
import { computed, ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { copyText } from '@/composables/useCopy'
import shadcnVariantsCss from '@/shadcn-variants.css?raw'
import { useTokensStore } from '@/stores/tokens'
import appCss from '@/style.css?raw'
import type { ColorFormat } from '@/tokens/color'
import { buildExportCss } from '@/tokens/export'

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

const css = computed(() =>
  open.value
    ? buildExportCss(
        { primitives: store.primitives, semantic: store.semantic, bridge: store.bridge, system: store.system },
        format.value,
        { app: appCss, variants: shadcnVariantsCss },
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
    <DialogContent class="editor-chrome bg-popover grid-cols-[minmax(0,1fr)] sm:max-w-2xl">
      <DialogHeader>
        <DialogTitle>Exportar CSS para shadcn-vue</DialogTitle>
        <DialogDescription>
          Sustituye todo el contenido de la hoja principal de tu proyecto (normalmente
          <code>src/style.css</code>) por este CSS.
        </DialogDescription>
      </DialogHeader>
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
          <Button variant="outline" size="sm" @click="download">
            <Download /> Descargar
          </Button>
          <Button size="sm" @click="copyText(css, 'CSS copiado')">
            <Copy /> Copiar
          </Button>
        </div>
      </div>
      <pre
        tabindex="0"
        aria-label="CSS exportado"
        class="bg-muted max-h-[50dvh] overflow-auto rounded-md border p-3 text-xs"
      ><code>{{ css }}</code></pre>
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'
import { ref } from 'vue'
import ExportDialog from '@/components/layout/ExportDialog.vue'
import PresetDialog from '@/components/layout/PresetDialog.vue'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useTheme } from '@/composables/useTheme'
import { useWorkspace } from '@/composables/useWorkspace'
import { useTokensStore } from '@/stores/tokens'
import type { ColorFormat } from '@/tokens/color'
import { SECTIONS, type Section } from '@/workspace/groups'

const { isDark } = useTheme()
const store = useTokensStore()
const confirmingReset = ref(false)
const { section } = useWorkspace()

// ToggleGroup permite desmarcar; se ignora para que siempre haya una opción.
const setSection = (value: unknown) => {
  if (value) section.value = value as Section
}
const setFormat = (value: unknown) => {
  if (value) store.format = value as ColorFormat
}

function reset() {
  store.reset()
  confirmingReset.value = false
}
</script>

<template>
  <header class="editor-chrome flex min-h-14 shrink-0 flex-wrap items-center justify-between gap-2 border-b px-4 py-2">
    <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
      <h1 class="font-semibold">Palette Studio</h1>
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        :spacing="0"
        aria-label="Sección"
        class="max-w-full overflow-x-auto"
        :model-value="section"
        @update:model-value="setSection"
      >
        <ToggleGroupItem
          v-for="item in SECTIONS"
          :key="item.id"
          :value="item.id"
          class="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
        >
          {{ item.label }}
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
    <div class="flex items-center gap-2">
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        :spacing="0"
        aria-label="Formato de color"
        :model-value="store.format"
        @update:model-value="setFormat"
      >
        <ToggleGroupItem value="hex">HEX</ToggleGroupItem>
        <ToggleGroupItem value="hsl">HSL</ToggleGroupItem>
      </ToggleGroup>
      <PresetDialog />
      <Dialog v-model:open="confirmingReset">
        <DialogTrigger as-child>
          <Button variant="outline" size="sm">Restaurar</Button>
        </DialogTrigger>
        <DialogContent class="editor-chrome bg-popover">
          <DialogHeader>
            <DialogTitle>¿Restaurar la paleta por defecto?</DialogTitle>
            <DialogDescription>Se perderán todos los cambios en las tres capas y los colores añadidos. No se puede deshacer.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" @click="confirmingReset = false">Cancelar</Button>
            <Button @click="reset">Restaurar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <ExportDialog />
      <Button
        variant="ghost"
        size="icon-sm"
        :aria-label="isDark ? 'Activar tema claro' : 'Activar tema oscuro'"
        @click="isDark = !isDark"
      >
        <Sun v-if="isDark" />
        <Moon v-else />
      </Button>
    </div>
  </header>
</template>

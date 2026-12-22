<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'
import { ref } from 'vue'
import ExportDialog from '@/components/layout/ExportDialog.vue'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useTheme } from '@/composables/useTheme'
import { useTokensStore } from '@/stores/tokens'

const { isDark } = useTheme()
const store = useTokensStore()
const confirmingReset = ref(false)

function reset() {
  store.reset()
  confirmingReset.value = false
}
</script>

<template>
  <header class="editor-chrome flex h-14 shrink-0 items-center justify-between border-b px-4 md:px-(--page-gutter)">
    <h1 class="font-semibold">Palette Studio</h1>
    <div class="flex items-center gap-2">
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

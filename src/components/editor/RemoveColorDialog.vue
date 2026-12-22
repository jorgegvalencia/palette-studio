<script setup lang="ts">
import { Trash2 } from '@lucide/vue'
import { computed, ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useTokensStore } from '@/stores/tokens'

const props = defineProps<{ scale: string }>()
const store = useTokensStore()
const open = ref(false)
const usages = computed(() => store.scaleUsages(props.scale).length)

function remove() {
  open.value = false
  store.removeScale(props.scale)
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger as-child>
      <Button variant="outline" size="xs"><Trash2 /> Eliminar color</Button>
    </DialogTrigger>
    <DialogContent class="editor-chrome bg-popover">
      <DialogHeader>
        <DialogTitle>¿Eliminar el color {{ scale }}?</DialogTitle>
        <DialogDescription>
          Se borran sus tonos y no se puede deshacer.
          <template v-if="usages">
            Las referencias semánticas que lo usan ({{ usages }}, entre los dos temas) vuelven a su valor por defecto.
          </template>
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <Button variant="outline" @click="open = false">Cancelar</Button>
        <Button variant="destructive" @click="remove">Eliminar</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

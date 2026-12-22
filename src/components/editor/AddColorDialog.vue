<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { computed, ref, useId } from 'vue'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { useTokensStore } from '@/stores/tokens'
import { formatColor, parseColor } from '@/tokens/color'
import { scaleNameError } from '@/tokens/primitives'
import { generateScale, STEPS } from '@/tokens/scale'

const emit = defineEmits<{ added: [name: string] }>()

const INITIAL_COLOR = '#0d9488'

const store = useTokensStore()
const id = useId()
const open = ref(false)
const name = ref('')
const value = ref(INITIAL_COLOR)

const base = computed(() => parseColor(value.value))
const preview = computed(() => (base.value ? generateScale(base.value) : null))
// Con el campo vacío no se regaña: basta con no dejar enviar.
const nameError = computed(() => (name.value ? scaleNameError(name.value, store.scales) : null))
const valid = computed(() => Boolean(name.value && base.value && !nameError.value))

function setOpen(next: boolean) {
  if (next) {
    name.value = ''
    value.value = INITIAL_COLOR
  }
  open.value = next
}

function submit() {
  if (!valid.value || !store.addScale(name.value, base.value!)) return
  emit('added', name.value)
  open.value = false
}
</script>

<template>
  <Dialog :open="open" @update:open="setOpen">
    <DialogTrigger as-child>
      <Button variant="outline" size="sm" class="w-full"><Plus /> Añadir color</Button>
    </DialogTrigger>
    <DialogContent class="editor-chrome bg-popover">
      <DialogHeader>
        <DialogTitle>Añadir color primitivo</DialogTitle>
        <DialogDescription>Los tonos 100–900 se generan a partir del 500 y se pueden retocar después.</DialogDescription>
      </DialogHeader>
      <form class="space-y-4" novalidate @submit.prevent="submit">
        <div class="space-y-1">
          <label :for="`${id}-name`" class="text-sm font-medium">Nombre</label>
          <Input
            :id="`${id}-name`"
            v-model="name"
            placeholder="teal"
            class="font-mono"
            autocomplete="off"
            spellcheck="false"
            :aria-invalid="Boolean(nameError)"
          />
          <p v-if="nameError" class="text-destructive text-xs">{{ nameError }}</p>
        </div>
        <div class="space-y-1">
          <label :for="`${id}-color`" class="text-sm font-medium">Color base (500)</label>
          <div class="flex gap-2">
            <input
              type="color"
              aria-label="Selector de color"
              class="h-9 w-12 shrink-0 cursor-pointer rounded-md border bg-transparent p-1"
              :value="base ? formatColor(base, 'hex') : INITIAL_COLOR"
              @input="value = ($event.target as HTMLInputElement).value"
            >
            <Input
              :id="`${id}-color`"
              v-model="value"
              class="font-mono"
              spellcheck="false"
              :aria-invalid="!base"
            />
          </div>
          <p v-if="!base" class="text-destructive text-xs">Escribe un color HEX o HSL válido.</p>
        </div>
        <div v-if="preview" class="flex h-8 overflow-hidden rounded-md" aria-hidden="true">
          <span v-for="step in STEPS" :key="step" class="flex-1" :style="{ backgroundColor: formatColor(preview[step]) }" />
        </div>
        <DialogFooter>
          <Button type="submit" :disabled="!valid">Añadir</Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>

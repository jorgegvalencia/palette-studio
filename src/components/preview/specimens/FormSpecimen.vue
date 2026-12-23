<script setup lang="ts">
import { useId } from 'vue'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'

const id = useId()
</script>

<template>
  <div class="space-y-3">
    <div class="space-y-1">
      <Label :for="`${id}-name`">Nombre</Label>
      <Input :id="`${id}-name`" placeholder="Mi sistema de diseño" />
    </div>
    <div class="space-y-1">
      <Label :for="`${id}-mail`">Correo</Label>
      <Input :id="`${id}-mail`" model-value="correo-no-valido" aria-invalid="true" />
      <p class="text-destructive text-sm">Escribe un correo válido.</p>
    </div>
    <div class="flex flex-wrap items-center gap-4">
      <div class="flex items-center gap-2">
        <Checkbox :id="`${id}-check`" :default-value="true" />
        <Label :for="`${id}-check`">Tema oscuro</Label>
      </div>
      <div class="flex items-center gap-2">
        <Switch :id="`${id}-switch`" :default-value="true" />
        <Label :for="`${id}-switch`">Avisos</Label>
      </div>
    </div>
    <Slider :default-value="[60]" aria-label="Volumen" />
  </div>
</template>

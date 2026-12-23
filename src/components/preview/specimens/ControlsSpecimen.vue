<script setup lang="ts">
import { ChevronsUpDown, Copy, Search } from '@lucide/vue'
import { useId } from 'vue'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { NumberField, NumberFieldContent, NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput } from '@/components/ui/number-field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { TagsInput, TagsInputInput, TagsInputItem, TagsInputItemDelete, TagsInputItemText } from '@/components/ui/tags-input'
import { Textarea } from '@/components/ui/textarea'

const id = useId()
</script>

<template>
  <div class="space-y-3">
    <InputGroup>
      <InputGroupInput placeholder="Buscar..." aria-label="Buscar" />
      <InputGroupAddon><Search /></InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="icon-xs" aria-label="Copiar"><Copy /></InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
    <Select default-value="private">
      <SelectTrigger class="w-full" aria-label="Visibilidad"><SelectValue /></SelectTrigger>
      <SelectContent>
        <SelectItem value="private">Privado</SelectItem>
        <SelectItem value="public">Público</SelectItem>
      </SelectContent>
    </Select>
    <!-- Réplica del disparador del combobox: es un botón. -->
    <Button variant="outline" class="w-full justify-between">Elige un framework <ChevronsUpDown class="opacity-50" /></Button>
    <NumberField :default-value="4" :min="0">
      <NumberFieldContent>
        <NumberFieldDecrement />
        <NumberFieldInput aria-label="Cantidad" />
        <NumberFieldIncrement />
      </NumberFieldContent>
    </NumberField>
    <TagsInput :default-value="['diseño', 'tokens']">
      <TagsInputItem v-for="tag in ['diseño', 'tokens']" :key="tag" :value="tag">
        <TagsInputItemText />
        <TagsInputItemDelete />
      </TagsInputItem>
      <TagsInputInput placeholder="Añadir..." aria-label="Añadir etiqueta" />
    </TagsInput>
    <Textarea placeholder="Descripción" aria-label="Descripción" />
    <RadioGroup default-value="web" aria-label="Plataforma" class="flex gap-4">
      <div v-for="platform in ['web', 'móvil']" :key="platform" class="flex items-center gap-2">
        <RadioGroupItem :id="`${id}-${platform}`" :value="platform" />
        <Label :for="`${id}-${platform}`">{{ platform }}</Label>
      </div>
    </RadioGroup>
  </div>
</template>

<script setup lang="ts">
import { AlignCenter, AlignLeft, AlignRight, Bold, ChevronDown, Italic } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from '@/components/ui/button-group'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap gap-2">
      <ButtonGroup>
        <Button variant="outline">Archivar</Button>
        <Button variant="outline">Mover</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="secondary">Publicar</Button>
        <ButtonGroupSeparator />
        <Button variant="secondary" size="icon" aria-label="Más opciones"><ChevronDown /></Button>
      </ButtonGroup>
      <ButtonGroup>
        <ButtonGroupText>https://</ButtonGroupText>
        <Button variant="outline">Ir</Button>
      </ButtonGroup>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Toggle aria-label="Negrita" :default-value="true"><Bold /></Toggle>
      <Toggle variant="outline" aria-label="Cursiva"><Italic /></Toggle>
      <ToggleGroup type="single" variant="outline" default-value="left" aria-label="Alineación">
        <ToggleGroupItem value="left" aria-label="Izquierda"><AlignLeft /></ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label="Centro"><AlignCenter /></ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="Derecha"><AlignRight /></ToggleGroupItem>
      </ToggleGroup>
    </div>
  </div>
</template>

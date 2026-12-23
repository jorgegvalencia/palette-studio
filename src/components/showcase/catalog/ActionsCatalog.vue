<script setup lang="ts">
import { AlignCenter, AlignLeft, AlignRight, ArrowRight, Bold, ChevronDown, Italic, LoaderCircle, Minus, Plus, Trash2, Underline } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from '@/components/ui/button-group'
import { Input } from '@/components/ui/input'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import ShowcaseSection from '../ShowcaseSection.vue'
import ShowcaseVariant from '../ShowcaseVariant.vue'

const variants = ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link'] as const
const alignments = [['left', AlignLeft], ['center', AlignCenter], ['right', AlignRight]] as const
const marks = [['bold', Bold], ['italic', Italic], ['underline', Underline]] as const
</script>

<template>
  <ShowcaseSection title="Button" group="Acciones">
    <ShowcaseVariant label="Variantes">
      <div class="flex flex-wrap items-center gap-3">
        <Button v-for="variant in variants" :key="variant" :variant="variant">{{ variant }}</Button>
      </div>
    </ShowcaseVariant>
    <ShowcaseVariant label="Tamaños">
      <div class="flex flex-wrap items-center gap-3">
        <Button size="xs">Extra pequeño</Button>
        <Button size="sm">Pequeño</Button>
        <Button>Normal</Button>
        <Button size="lg">Grande</Button>
        <Button variant="outline" size="icon" aria-label="Eliminar"><Trash2 /></Button>
      </div>
    </ShowcaseVariant>
    <ShowcaseVariant label="Con icono y estados">
      <div class="flex flex-wrap items-center gap-3">
        <Button><Plus /> Crear</Button>
        <Button variant="outline">Continuar <ArrowRight /></Button>
        <Button disabled><LoaderCircle class="animate-spin" /> Guardando</Button>
        <Button disabled>Deshabilitado</Button>
      </div>
    </ShowcaseVariant>
  </ShowcaseSection>

  <ShowcaseSection title="Button group" group="Acciones">
    <div class="flex flex-wrap items-start gap-6">
      <ShowcaseVariant label="Horizontal">
        <ButtonGroup>
          <Button variant="outline">Archivar</Button>
          <Button variant="outline">Mover</Button>
          <Button variant="outline">Informar</Button>
        </ButtonGroup>
      </ShowcaseVariant>
      <ShowcaseVariant label="Botón partido">
        <ButtonGroup>
          <Button variant="secondary">Publicar</Button>
          <ButtonGroupSeparator />
          <Button variant="secondary" size="icon" aria-label="Más opciones"><ChevronDown /></Button>
        </ButtonGroup>
      </ShowcaseVariant>
      <ShowcaseVariant label="Vertical">
        <ButtonGroup orientation="vertical">
          <Button variant="outline" size="icon" aria-label="Acercar"><Plus /></Button>
          <Button variant="outline" size="icon" aria-label="Alejar"><Minus /></Button>
        </ButtonGroup>
      </ShowcaseVariant>
      <ShowcaseVariant label="Con texto e input">
        <ButtonGroup>
          <ButtonGroupText>https://</ButtonGroupText>
          <Input placeholder="dominio.com" aria-label="Dominio" class="w-40" />
          <Button variant="outline">Ir</Button>
        </ButtonGroup>
      </ShowcaseVariant>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Toggle" group="Acciones">
    <div class="flex flex-wrap items-center gap-3">
      <Toggle aria-label="Negrita"><Bold /></Toggle>
      <Toggle aria-label="Cursiva" :default-value="true"><Italic /></Toggle>
      <Toggle variant="outline"><Underline /> Subrayado</Toggle>
      <Toggle variant="outline" size="sm">Pequeño</Toggle>
      <Toggle variant="outline" size="lg">Grande</Toggle>
      <Toggle variant="outline" disabled>Deshabilitado</Toggle>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Toggle group" group="Acciones">
    <div class="flex flex-wrap items-start gap-6">
      <ShowcaseVariant label="Selección única">
        <ToggleGroup type="single" variant="outline" default-value="left" aria-label="Alineación">
          <ToggleGroupItem v-for="[value, icon] in alignments" :key="value" :value="value" :aria-label="value">
            <component :is="icon" />
          </ToggleGroupItem>
        </ToggleGroup>
      </ShowcaseVariant>
      <ShowcaseVariant label="Selección múltiple">
        <ToggleGroup type="multiple" :default-value="['bold']" aria-label="Formato">
          <ToggleGroupItem v-for="[value, icon] in marks" :key="value" :value="value" :aria-label="value">
            <component :is="icon" />
          </ToggleGroupItem>
        </ToggleGroup>
      </ShowcaseVariant>
    </div>
  </ShowcaseSection>
</template>

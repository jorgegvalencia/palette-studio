<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useTokensStore } from '@/stores/tokens'
import ShowcaseSection from './ShowcaseSection.vue'

const store = useTokensStore()

const textStyles = [
  ['display', 'text-4xl font-bold font-heading'],
  ['headline', 'text-2xl font-semibold font-heading'],
  ['heading', 'text-xl font-semibold font-heading'],
  ['title', 'text-lg font-medium'],
  ['body', 'text-base'],
  ['label', 'text-sm font-medium'],
  ['caption', 'text-xs text-muted-foreground'],
] as const

const shadows = [
  ['xs', 'shadow-xs'],
  ['sm', 'shadow-sm'],
  ['md', 'shadow-md'],
  ['lg', 'shadow-lg'],
  ['xl', 'shadow-xl'],
] as const

const radii = ['rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl', 'rounded-2xl']
</script>

<template>
  <div class="space-y-section">
    <ShowcaseSection title="Tipografía">
      <div v-for="[role, classes] in textStyles" :key="role">
        <code class="text-muted-foreground text-xs">--brand-text-{{ role }}</code>
        <p :class="classes">El veloz murciélago hindú comía feliz cardillo y kiwi</p>
      </div>
    </ShowcaseSection>

    <ShowcaseSection title="Escala de espaciado">
      <div v-for="(value, key) in store.system.primitives.space" :key="key" class="gap-inline flex items-center">
        <code class="text-muted-foreground w-28 text-xs">--p-space-{{ key }}</code>
        <span class="bg-primary block h-3 rounded-sm" :style="{ width: `var(--p-space-${key})` }" />
        <span class="text-muted-foreground text-xs">{{ value }}px</span>
      </div>
    </ShowcaseSection>

    <ShowcaseSection title="Espaciado en uso">
      <Card class="py-card">
        <CardHeader class="px-card">
          <CardTitle>Formulario con tokens</CardTitle>
          <CardDescription>Usa p-card, gap-field y gap-inline.</CardDescription>
        </CardHeader>
        <CardContent class="px-card gap-field flex flex-col">
          <Input placeholder="Nombre" aria-label="Nombre" />
          <Input placeholder="Correo" aria-label="Correo" />
          <div class="gap-inline flex">
            <Button>Guardar</Button>
            <Button variant="outline">Cancelar</Button>
          </div>
        </CardContent>
      </Card>
    </ShowcaseSection>

    <ShowcaseSection title="Sombras">
      <div class="gap-card flex flex-wrap">
        <div
          v-for="[name, shadow] in shadows"
          :key="name"
          class="bg-card text-card-foreground flex size-28 items-center justify-center rounded-lg border text-xs"
          :class="shadow"
        >
          shadow-{{ name }}
        </div>
      </div>
    </ShowcaseSection>

    <ShowcaseSection title="Radios">
      <div class="gap-inline flex flex-wrap">
        <div
          v-for="radius in radii"
          :key="radius"
          class="bg-secondary text-secondary-foreground flex size-24 items-center justify-center text-xs"
          :class="radius"
        >
          {{ radius }}
        </div>
      </div>
    </ShowcaseSection>
  </div>
</template>

<script setup lang="ts">
import { ArrowUpRight, MoreHorizontal, Sparkles } from '@lucide/vue'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import InvoiceTable from '../InvoiceTable.vue'
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import ChartsDemo from '../ChartsDemo.vue'
import ShowcaseSection from '../ShowcaseSection.vue'
import ShowcaseVariant from '../ShowcaseVariant.vue'

const badgeVariants = ['default', 'secondary', 'outline', 'destructive', 'ghost', 'link'] as const
const stateBadges = ['info-subtle', 'success-subtle', 'warning-subtle', 'danger-subtle', 'magic-subtle'] as const
const questions = [
  ['one', '¿Qué es un token primitivo?', 'Un valor crudo de la paleta, sin intención de uso.'],
  ['two', '¿Qué es un token semántico?', 'Un nombre con intención que apunta a una primitiva.'],
  ['three', '¿Para qué sirven las variables puente?', 'Conectan los tokens con las variables que espera shadcn-vue.'],
] as const
const metrics = [['Ingresos', '24.300 €', '+12 %'], ['Usuarios', '1.842', '+4 %'], ['Bajas', '27', '-2 %']] as const
</script>

<template>
  <ShowcaseSection title="Accordion" group="Datos">
    <ShowcaseVariant label="Uno abierto">
      <Accordion type="single" collapsible default-value="one">
        <AccordionItem v-for="[value, question, answer] in questions" :key="value" :value="value">
          <AccordionTrigger>{{ question }}</AccordionTrigger>
          <AccordionContent>{{ answer }}</AccordionContent>
        </AccordionItem>
      </Accordion>
    </ShowcaseVariant>
    <ShowcaseVariant label="Varios abiertos, en card">
      <Card class="py-0">
        <CardContent>
          <Accordion type="multiple">
            <AccordionItem value="shipping">
              <AccordionTrigger>Envíos</AccordionTrigger>
              <AccordionContent>Entrega en 48 horas.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="returns" disabled>
              <AccordionTrigger>Devoluciones (deshabilitado)</AccordionTrigger>
              <AccordionContent>30 días.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </ShowcaseVariant>
  </ShowcaseSection>

  <ShowcaseSection title="Badge" group="Datos">
    <ShowcaseVariant label="Variantes">
      <div class="flex flex-wrap items-center gap-3">
        <Badge v-for="variant in badgeVariants" :key="variant" :variant="variant">{{ variant }}</Badge>
      </div>
    </ShowcaseVariant>
    <ShowcaseVariant label="Estados e icono">
      <div class="flex flex-wrap items-center gap-3">
        <Badge v-for="variant in stateBadges" :key="variant" :variant="variant">{{ variant.replace('-subtle', '') }}</Badge>
        <Badge><Sparkles /> Nuevo</Badge>
        <Badge variant="outline">Ver más <ArrowUpRight /></Badge>
      </div>
    </ShowcaseVariant>
  </ShowcaseSection>

  <ShowcaseSection title="Card" group="Datos">
    <ShowcaseVariant label="Métricas">
      <div class="grid gap-4 sm:grid-cols-3">
        <Card v-for="[label, value, delta] in metrics" :key="label" size="sm">
          <CardHeader>
            <CardDescription>{{ label }}</CardDescription>
            <CardTitle class="text-2xl">{{ value }}</CardTitle>
          </CardHeader>
          <CardContent class="text-muted-foreground text-xs">{{ delta }} respecto al mes anterior</CardContent>
        </Card>
      </div>
    </ShowcaseVariant>
    <ShowcaseVariant label="Con acción, formulario y pie">
      <Card>
        <CardHeader>
          <CardTitle>Nuevo proyecto</CardTitle>
          <CardDescription>Dale un nombre para empezar.</CardDescription>
          <CardAction><Button variant="ghost" size="icon-sm" aria-label="Más"><MoreHorizontal /></Button></CardAction>
        </CardHeader>
        <CardContent class="space-y-2">
          <Label for="card-name">Nombre</Label>
          <Input id="card-name" placeholder="Mi sistema de diseño" />
        </CardContent>
        <CardFooter class="justify-end gap-3">
          <Button variant="outline">Cancelar</Button>
          <Button>Crear</Button>
        </CardFooter>
      </Card>
    </ShowcaseVariant>
  </ShowcaseSection>

  <ShowcaseSection title="Table" group="Datos">
    <InvoiceTable />
  </ShowcaseSection>

  <ShowcaseSection title="Avatar" group="Datos">
    <div class="flex flex-wrap items-center gap-4">
      <Avatar size="sm"><AvatarFallback>AB</AvatarFallback></Avatar>
      <Avatar><AvatarFallback class="bg-primary text-primary-foreground">CD</AvatarFallback></Avatar>
      <Avatar size="lg"><AvatarFallback>EF</AvatarFallback></Avatar>
      <AvatarGroup>
        <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
        <Avatar><AvatarFallback>IJ</AvatarFallback></Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Separator" group="Datos">
    <Separator />
    <div class="flex h-5 items-center gap-3 text-sm">
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>API</span>
      <Separator orientation="vertical" />
      <span>Blog</span>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Gráficas" group="Datos" hint="Dibujadas con CSS usando --chart-1 a --chart-5.">
    <ChartsDemo />
  </ShowcaseSection>
</template>

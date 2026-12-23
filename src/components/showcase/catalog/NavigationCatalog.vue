<script setup lang="ts">
import { Check, ChevronLeft, ChevronRight, CreditCard, Slash, User } from '@lucide/vue'
import {
  Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { Stepper, StepperDescription, StepperIndicator, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from '@/components/ui/stepper'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import SidebarDemo from '../SidebarDemo.vue'
import ShowcaseSection from '../ShowcaseSection.vue'
import ShowcaseVariant from '../ShowcaseVariant.vue'

const steps = [
  { step: 1, title: 'Cuenta', description: 'Tus datos' },
  { step: 2, title: 'Equipo', description: 'Invita gente' },
  { step: 3, title: 'Listo', description: 'Revisa y crea' },
]
</script>

<template>
  <ShowcaseSection title="Breadcrumb" group="Navegación">
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem><BreadcrumbLink href="#">Inicio</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink href="#">Proyectos</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbPage>Palette Studio</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem><BreadcrumbLink href="#">Ajustes</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator><Slash /></BreadcrumbSeparator>
        <BreadcrumbItem><BreadcrumbPage>Facturación</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  </ShowcaseSection>

  <ShowcaseSection title="Pagination" group="Navegación">
    <Pagination v-slot="{ page }" :items-per-page="10" :total="100" :default-page="2" :sibling-count="1" show-edges>
      <PaginationContent v-slot="{ items }">
        <PaginationPrevious><ChevronLeft /><span class="sr-only">Anterior</span></PaginationPrevious>
        <template v-for="(item, index) in items" :key="index">
          <PaginationItem v-if="item.type === 'page'" :value="item.value" :is-active="item.value === page">{{ item.value }}</PaginationItem>
          <PaginationEllipsis v-else :index="index" />
        </template>
        <PaginationNext><ChevronRight /><span class="sr-only">Siguiente</span></PaginationNext>
      </PaginationContent>
    </Pagination>
  </ShowcaseSection>

  <ShowcaseSection title="Tabs" group="Navegación">
    <ShowcaseVariant label="Por defecto">
      <Tabs default-value="account">
        <TabsList>
          <TabsTrigger value="account"><User /> Cuenta</TabsTrigger>
          <TabsTrigger value="billing"><CreditCard /> Facturación</TabsTrigger>
          <TabsTrigger value="team" disabled>Equipo</TabsTrigger>
        </TabsList>
        <TabsContent value="account" class="text-muted-foreground text-sm">Datos de tu cuenta.</TabsContent>
        <TabsContent value="billing" class="text-muted-foreground text-sm">Métodos de pago y facturas.</TabsContent>
      </Tabs>
    </ShowcaseVariant>
    <ShowcaseVariant label="Línea">
      <Tabs default-value="summary">
        <TabsList variant="line">
          <TabsTrigger value="summary">Resumen</TabsTrigger>
          <TabsTrigger value="activity">Actividad</TabsTrigger>
        </TabsList>
        <TabsContent value="summary" class="text-muted-foreground text-sm">Vista general.</TabsContent>
        <TabsContent value="activity" class="text-muted-foreground text-sm">Últimos cambios.</TabsContent>
      </Tabs>
    </ShowcaseVariant>
  </ShowcaseSection>

  <ShowcaseSection title="Stepper" group="Navegación">
    <Stepper :default-value="2" class="w-full items-start">
      <StepperItem v-for="item in steps" :key="item.step" v-slot="{ state }" :step="item.step" class="relative flex-1 flex-col">
        <StepperSeparator v-if="item.step !== steps.length" class="absolute top-4.5 right-[calc(-50%+1.5rem)] left-[calc(50%+1.5rem)] block h-0.5 rounded-full" />
        <StepperTrigger as-child>
          <Button :variant="state === 'inactive' ? 'outline' : 'default'" size="icon" class="z-10 rounded-full" :aria-label="item.title">
            <Check v-if="state === 'completed'" />
            <StepperIndicator v-else class="bg-transparent! text-current!">{{ item.step }}</StepperIndicator>
          </Button>
        </StepperTrigger>
        <div class="text-center">
          <StepperTitle class="text-sm font-medium">{{ item.title }}</StepperTitle>
          <StepperDescription>{{ item.description }}</StepperDescription>
        </div>
      </StepperItem>
    </Stepper>
  </ShowcaseSection>

  <ShowcaseSection title="Sidebar" group="Navegación">
    <SidebarDemo />
  </ShowcaseSection>
</template>

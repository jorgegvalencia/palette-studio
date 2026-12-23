<script setup lang="ts">
import { Check, ChevronLeft, ChevronRight } from '@lucide/vue'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { Stepper, StepperIndicator, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from '@/components/ui/stepper'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

const steps = ['Cuenta', 'Equipo', 'Listo']
</script>

<template>
  <div class="space-y-4">
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem><BreadcrumbLink href="#">Inicio</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbPage>Ajustes</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
    <Pagination v-slot="{ page }" :items-per-page="10" :total="30" :default-page="2" class="justify-start">
      <PaginationContent v-slot="{ items }">
        <PaginationPrevious><ChevronLeft /><span class="sr-only">Anterior</span></PaginationPrevious>
        <template v-for="(item, index) in items" :key="index">
          <PaginationItem v-if="item.type === 'page'" :value="item.value" :is-active="item.value === page">{{ item.value }}</PaginationItem>
        </template>
        <PaginationNext><ChevronRight /><span class="sr-only">Siguiente</span></PaginationNext>
      </PaginationContent>
    </Pagination>
    <Tabs default-value="summary">
      <TabsList variant="line">
        <TabsTrigger value="summary">Resumen</TabsTrigger>
        <TabsTrigger value="activity">Actividad</TabsTrigger>
      </TabsList>
    </Tabs>
    <Stepper :default-value="2" class="w-full items-start">
      <StepperItem v-for="(title, index) in steps" :key="title" v-slot="{ state }" :step="index + 1" class="relative flex-1 flex-col">
        <StepperSeparator v-if="index < steps.length - 1" class="absolute top-4.5 right-[calc(-50%+1.5rem)] left-[calc(50%+1.5rem)] block h-0.5 rounded-full" />
        <StepperTrigger as-child>
          <Button :variant="state === 'inactive' ? 'outline' : 'default'" size="icon" class="z-10 rounded-full" :aria-label="title">
            <Check v-if="state === 'completed'" />
            <StepperIndicator v-else class="bg-transparent! text-current!">{{ index + 1 }}</StepperIndicator>
          </Button>
        </StepperTrigger>
        <StepperTitle class="text-xs font-medium">{{ title }}</StepperTitle>
      </StepperItem>
    </Stepper>
  </div>
</template>

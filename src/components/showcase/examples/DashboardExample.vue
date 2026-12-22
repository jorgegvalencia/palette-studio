<script setup lang="ts">
import { Download, Sparkles } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import ChartsDemo from '../ChartsDemo.vue'
import InvoiceTable from '../InvoiceTable.vue'

const goals = [['Ventas trimestrales', 72], ['Clientes nuevos', 45]] as const
</script>

<template>
  <div class="space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center gap-3">
        <Avatar><AvatarFallback class="bg-primary text-primary-foreground">AC</AvatarFallback></Avatar>
        <div>
          <p class="font-heading text-xl font-semibold">Panel de Acme</p>
          <p class="text-muted-foreground text-sm">Resumen de este mes</p>
        </div>
      </div>
      <div class="flex gap-2">
        <Button variant="outline"><Download /> Descargar</Button>
        <Button>Nueva factura</Button>
      </div>
    </div>

    <Alert variant="magic-subtle">
      <Sparkles />
      <AlertTitle>Sugerencia</AlertTitle>
      <AlertDescription>Hay una factura vencida. ¿Preparo un recordatorio?</AlertDescription>
    </Alert>

    <div class="grid gap-4 sm:grid-cols-2">
      <Card v-for="[label, value] in goals" :key="label">
        <CardHeader>
          <CardDescription>{{ label }}</CardDescription>
          <CardTitle class="text-2xl">{{ value }} %</CardTitle>
        </CardHeader>
        <CardContent class="space-y-3">
          <Progress :model-value="value" :aria-label="label" />
          <Badge :variant="value > 60 ? 'success-subtle' : 'warning-subtle'">
            {{ value > 60 ? 'En objetivo' : 'Por debajo' }}
          </Badge>
        </CardContent>
      </Card>
    </div>

    <ChartsDemo />

    <Card>
      <CardHeader><CardTitle>Últimas facturas</CardTitle></CardHeader>
      <CardContent><InvoiceTable /></CardContent>
    </Card>
  </div>
</template>

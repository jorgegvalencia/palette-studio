<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Plan profesional</CardTitle>
      <CardDescription>Se renueva el 1 de cada mes.</CardDescription>
    </CardHeader>
    <CardContent><p class="font-heading text-2xl font-semibold">24 € / mes</p></CardContent>
    <CardFooter class="flex-wrap gap-2">
      <Button size="sm">Cambiar plan</Button>
      <Button size="sm" variant="outline">Facturas</Button>
    </CardFooter>
  </Card>
</template>

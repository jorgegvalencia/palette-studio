<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { Button } from '@/components/ui/button'
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Button>Principal</Button>
    <Button variant="secondary">Secundario</Button>
    <Button variant="outline">Contorno</Button>
    <Button variant="ghost">Fantasma</Button>
    <Button variant="destructive">Borrar</Button>
    <Button variant="link">Enlace</Button>
    <Button size="sm"><Plus /> Pequeño</Button>
    <Button disabled>Deshabilitado</Button>
  </div>
</template>

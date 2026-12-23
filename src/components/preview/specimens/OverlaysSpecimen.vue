<script setup lang="ts">
import { Button } from '@/components/ui/button'
</script>

<template>
  <!-- Réplicas fijas de las superposiciones, para verlas sin tener que abrirlas. -->
  <div class="space-y-4">
    <div class="bg-popover text-popover-foreground ring-foreground/10 w-48 rounded-md p-1 text-sm shadow-md ring-1">
      <p class="text-muted-foreground px-2 py-1 text-xs">Menú</p>
      <p class="bg-accent text-accent-foreground rounded-sm px-2 py-1.5">Duplicar</p>
      <p class="px-2 py-1.5">Archivar</p>
    </div>
    <div class="bg-foreground text-background w-fit rounded-md px-3 py-1.5 text-xs">Texto de un tooltip</div>
    <div class="bg-popover text-popover-foreground ring-foreground/10 space-y-2 rounded-xl p-4 shadow-lg ring-1">
      <p class="font-heading text-lg font-semibold">Diálogo</p>
      <p class="text-muted-foreground text-sm">¿Quieres publicar los cambios?</p>
      <div class="flex justify-end gap-2">
        <Button size="sm" variant="outline">Cancelar</Button>
        <Button size="sm">Publicar</Button>
      </div>
    </div>
    <div class="bg-popover text-popover-foreground ring-foreground/10 space-y-2 rounded-xl p-4 shadow-lg ring-1">
      <p class="font-heading text-lg font-semibold">¿Eliminar el proyecto?</p>
      <p class="text-muted-foreground text-sm">No se puede deshacer.</p>
      <div class="flex justify-end gap-2">
        <Button size="sm" variant="outline">Cancelar</Button>
        <Button size="sm" variant="danger">Eliminar</Button>
      </div>
    </div>
    <div class="bg-popover text-popover-foreground border-border rounded-md border p-3 text-sm shadow-xl">Panel flotante</div>
  </div>
</template>

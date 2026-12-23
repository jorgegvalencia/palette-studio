<script setup lang="ts">
import { Badge } from '@/components/ui/badge'
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <Badge>Nuevo</Badge>
    <Badge variant="secondary">Borrador</Badge>
    <Badge variant="outline">Versión 2</Badge>
    <Badge variant="destructive">Vencido</Badge>
  </div>
</template>

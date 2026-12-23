<script setup lang="ts">
import InvoiceTable from '@/components/showcase/InvoiceTable.vue'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
</script>

<template>
  <Tabs default-value="all">
    <TabsList>
      <TabsTrigger value="all">Todas</TabsTrigger>
      <TabsTrigger value="paid">Pagadas</TabsTrigger>
    </TabsList>
    <TabsContent value="all"><InvoiceTable /></TabsContent>
    <TabsContent value="paid" class="text-muted-foreground">Una factura pagada este mes.</TabsContent>
  </Tabs>
</template>

<script setup lang="ts">
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const invoices = [
  { id: 'FAC-001', client: 'Acme', status: 'Pagada', variant: 'success-subtle', total: '1.200 €' },
  { id: 'FAC-002', client: 'Globex', status: 'Pendiente', variant: 'warning-subtle', total: '830 €' },
  { id: 'FAC-003', client: 'Initech', status: 'Vencida', variant: 'danger-subtle', total: '2.450 €' },
  { id: 'FAC-004', client: 'Umbrella', status: 'Borrador', variant: 'secondary', total: '190 €' },
] as const
</script>

<template>
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Factura</TableHead>
        <TableHead>Cliente</TableHead>
        <TableHead>Estado</TableHead>
        <TableHead class="text-right">Total</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow v-for="invoice in invoices" :key="invoice.id">
        <TableCell class="font-medium">{{ invoice.id }}</TableCell>
        <TableCell>{{ invoice.client }}</TableCell>
        <TableCell><Badge :variant="invoice.variant">{{ invoice.status }}</Badge></TableCell>
        <TableCell class="text-right">{{ invoice.total }}</TableCell>
      </TableRow>
    </TableBody>
  </Table>
</template>

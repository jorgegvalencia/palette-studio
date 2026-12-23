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
  <div class="@container">
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Factura</TableHead>
        <TableHead class="hidden @xs:table-cell">Cliente</TableHead>
        <TableHead>Estado</TableHead>
        <TableHead class="hidden text-right @3xs:table-cell">Total</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow v-for="invoice in invoices" :key="invoice.id">
        <TableCell class="font-medium">{{ invoice.id }}</TableCell>
        <TableCell class="hidden @xs:table-cell">{{ invoice.client }}</TableCell>
        <TableCell><Badge :variant="invoice.variant">{{ invoice.status }}</Badge></TableCell>
        <TableCell class="hidden text-right @3xs:table-cell">{{ invoice.total }}</TableCell>
      </TableRow>
    </TableBody>
  </Table>
  </div>
</template>

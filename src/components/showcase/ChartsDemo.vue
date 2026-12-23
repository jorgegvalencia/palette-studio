<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const series = [
  { name: 'Web', value: 38, color: 'var(--chart-1)' },
  { name: 'Móvil', value: 26, color: 'var(--chart-2)' },
  { name: 'Tienda', value: 18, color: 'var(--chart-3)' },
  { name: 'Socios', value: 12, color: 'var(--chart-4)' },
  { name: 'Otros', value: 6, color: 'var(--chart-5)' },
]

let start = 0
const donut = `conic-gradient(${series
  .map(({ value, color }) => `${color} ${start}% ${(start += value)}%`)
  .join(', ')})`
const max = Math.max(...series.map((item) => item.value))
</script>

<template>
  <div class="@container">
    <div class="grid gap-4 @lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Ventas por canal</CardTitle></CardHeader>
        <CardContent>
          <ul class="flex h-40 items-end gap-1 @xs:gap-3">
            <li v-for="item in series" :key="item.name" class="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
              <span class="text-xs">{{ item.value }}</span>
              <span class="w-full rounded-t-sm" :style="{ height: `${(item.value / max) * 75}%`, background: item.color }" />
              <span class="text-muted-foreground text-xs">{{ item.name }}</span>
            </li>
          </ul>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Reparto</CardTitle></CardHeader>
        <CardContent class="flex flex-wrap items-center gap-4 @xs:gap-6">
          <div
            aria-hidden="true"
            class="size-32 shrink-0 rounded-full"
            :style="{ background: donut, mask: 'radial-gradient(circle, transparent 55%, #000 56%)' }"
          />
          <ul class="space-y-1 text-sm">
            <li v-for="item in series" :key="item.name" class="flex items-center gap-2">
              <span class="size-3 rounded-sm" :style="{ background: item.color }" />
              {{ item.name }} · {{ item.value }} %
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  </div>
</template>

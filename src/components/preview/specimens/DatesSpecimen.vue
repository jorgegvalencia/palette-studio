<script setup lang="ts">
import { getLocalTimeZone, today, type DateValue } from '@internationalized/date'
import { CalendarIcon } from '@lucide/vue'
import { shallowRef } from 'vue'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { RangeCalendar } from '@/components/ui/range-calendar'

const now = today(getLocalTimeZone())
const day = shallowRef<DateValue>(now)
const period = { start: now, end: now.add({ days: 4 }) }
</script>

<template>
  <div class="space-y-3">
    <Button variant="outline" class="text-muted-foreground w-full justify-start"><CalendarIcon /> Elige una fecha</Button>
    <Calendar v-model="day" locale="es-ES" :week-starts-on="1" class="bg-card w-fit max-w-full overflow-x-auto rounded-md border" />
    <RangeCalendar :default-value="period" locale="es-ES" :week-starts-on="1" class="bg-card w-fit max-w-full overflow-x-auto rounded-md border" />
  </div>
</template>

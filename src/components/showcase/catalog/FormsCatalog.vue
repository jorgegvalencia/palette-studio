<script setup lang="ts">
import { getLocalTimeZone, today, type DateValue } from '@internationalized/date'
import { CalendarIcon, Check, ChevronsUpDown, Copy, Search, SendHorizontal } from '@lucide/vue'
import type { DateRange } from 'reka-ui'
import { ref, shallowRef } from 'vue'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Combobox, ComboboxAnchor, ComboboxEmpty, ComboboxGroup, ComboboxInput, ComboboxItem, ComboboxItemIndicator, ComboboxList, ComboboxTrigger,
} from '@/components/ui/combobox'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { NumberField, NumberFieldContent, NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput } from '@/components/ui/number-field'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { RangeCalendar } from '@/components/ui/range-calendar'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { TagsInput, TagsInputInput, TagsInputItem, TagsInputItemDelete, TagsInputItemText } from '@/components/ui/tags-input'
import { Textarea } from '@/components/ui/textarea'
import ShowcaseSection from '../ShowcaseSection.vue'
import ShowcaseVariant from '../ShowcaseVariant.vue'

const frameworks = ['Vue', 'Nuxt', 'Astro', 'SvelteKit']
const framework = ref('Vue')
const tags = ref(['diseño', 'tokens'])
const volume = ref([60])
const range = ref([20, 75])

const now = today(getLocalTimeZone())
const day = shallowRef<DateValue>(now)
const picked = shallowRef<DateValue>()
const period = shallowRef<DateRange>({ start: now, end: now.add({ days: 6 }) })

const format = (date?: DateValue) =>
  date ? date.toDate(getLocalTimeZone()).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }) : ''
</script>

<template>
  <ShowcaseSection title="Label" group="Formularios">
    <div class="grid gap-4 sm:grid-cols-2">
      <div class="space-y-2">
        <Label for="label-basic">Nombre</Label>
        <Input id="label-basic" />
      </div>
      <div class="space-y-2">
        <Label for="label-required">Correo <span class="text-destructive" aria-hidden="true">*</span></Label>
        <Input id="label-required" type="email" required />
      </div>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Input" group="Formularios">
    <div class="grid gap-4 sm:grid-cols-2">
      <ShowcaseVariant label="Con placeholder">
        <Input placeholder="Mi sistema de diseño" aria-label="Con placeholder" />
      </ShowcaseVariant>
      <ShowcaseVariant label="Deshabilitado">
        <Input model-value="No editable" disabled aria-label="Deshabilitado" />
      </ShowcaseVariant>
      <ShowcaseVariant label="Con error">
        <Input model-value="correo-no-valido" aria-invalid="true" aria-label="Con error" aria-describedby="input-error" />
        <p id="input-error" class="text-destructive text-sm">Escribe un correo válido.</p>
      </ShowcaseVariant>
      <ShowcaseVariant label="Archivo">
        <Input type="file" aria-label="Archivo" />
      </ShowcaseVariant>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Input group" group="Formularios">
    <div class="grid gap-4 sm:grid-cols-2">
      <InputGroup>
        <InputGroupInput placeholder="Buscar..." aria-label="Buscar" />
        <InputGroupAddon><Search /></InputGroupAddon>
        <InputGroupAddon align="inline-end">12 resultados</InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>
        <InputGroupInput placeholder="dominio.com" aria-label="Dominio" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Copiar"><Copy /></InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup class="sm:col-span-2">
        <InputGroupTextarea placeholder="Escribe un mensaje..." aria-label="Mensaje" />
        <InputGroupAddon align="block-end">
          <InputGroupText>0/280</InputGroupText>
          <InputGroupButton class="ml-auto" variant="default" size="icon-xs" aria-label="Enviar"><SendHorizontal /></InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Textarea" group="Formularios">
    <div class="grid gap-4 sm:grid-cols-2">
      <Textarea placeholder="¿Para qué es este proyecto?" aria-label="Descripción" />
      <Textarea model-value="No editable" disabled aria-label="Descripción deshabilitada" />
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Number field" group="Formularios">
    <div class="grid gap-4 sm:grid-cols-2">
      <NumberField :default-value="4" :min="0" :max="10">
        <Label>Cantidad</Label>
        <NumberFieldContent>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldContent>
      </NumberField>
      <NumberField :default-value="1200" :step="50" :format-options="{ style: 'currency', currency: 'EUR' }" locale="es-ES">
        <Label>Presupuesto</Label>
        <NumberFieldContent>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldContent>
      </NumberField>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Tags input" group="Formularios">
    <TagsInput v-model="tags">
      <TagsInputItem v-for="tag in tags" :key="tag" :value="tag">
        <TagsInputItemText />
        <TagsInputItemDelete />
      </TagsInputItem>
      <TagsInputInput placeholder="Añadir etiqueta..." aria-label="Añadir etiqueta" />
    </TagsInput>
  </ShowcaseSection>

  <ShowcaseSection title="Select" group="Formularios">
    <div class="flex flex-wrap items-center gap-3">
      <Select default-value="private">
        <SelectTrigger class="w-48" aria-label="Visibilidad"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Visibilidad</SelectLabel>
            <SelectItem value="private">Privado</SelectItem>
            <SelectItem value="public">Público</SelectItem>
            <SelectItem value="team" disabled>Equipo</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger size="sm" class="w-40" aria-label="Orden"><SelectValue placeholder="Ordenar por" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="name">Nombre</SelectItem>
          <SelectItem value="date">Fecha</SelectItem>
        </SelectContent>
      </Select>
    </div>
    <ShowcaseVariant label="Vista fija">
      <div class="bg-popover text-popover-foreground ring-foreground/10 w-48 rounded-md p-1 text-sm shadow-md ring-1">
        <p class="text-muted-foreground px-2 py-1.5 text-xs">Visibilidad</p>
        <p class="bg-accent text-accent-foreground flex items-center justify-between rounded-sm px-2 py-1.5">Privado <Check class="size-4" /></p>
        <p class="px-2 py-1.5">Público</p>
        <p class="px-2 py-1.5 opacity-50">Equipo</p>
      </div>
    </ShowcaseVariant>
  </ShowcaseSection>

  <ShowcaseSection title="Checkbox" group="Formularios">
    <div class="flex flex-wrap gap-6">
      <div class="flex items-center gap-2"><Checkbox id="check-off" /><Label for="check-off">Sin marcar</Label></div>
      <div class="flex items-center gap-2"><Checkbox id="check-on" :default-value="true" /><Label for="check-on">Marcada</Label></div>
      <div class="flex items-center gap-2"><Checkbox id="check-mixed" default-value="indeterminate" /><Label for="check-mixed">Indeterminada</Label></div>
      <div class="flex items-center gap-2"><Checkbox id="check-invalid" aria-invalid="true" /><Label for="check-invalid">Con error</Label></div>
      <div class="flex items-center gap-2"><Checkbox id="check-disabled" disabled :default-value="true" /><Label for="check-disabled">Deshabilitada</Label></div>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Combobox" group="Formularios">
    <Combobox v-model="framework">
      <ComboboxAnchor as-child>
        <ComboboxTrigger as-child>
          <Button variant="outline" class="w-56 justify-between">{{ framework }} <ChevronsUpDown class="opacity-50" /></Button>
        </ComboboxTrigger>
      </ComboboxAnchor>
      <ComboboxList class="w-56">
        <ComboboxInput placeholder="Buscar framework..." />
        <ComboboxEmpty>Sin resultados.</ComboboxEmpty>
        <ComboboxGroup>
          <ComboboxItem v-for="item in frameworks" :key="item" :value="item">
            {{ item }}
            <ComboboxItemIndicator><Check /></ComboboxItemIndicator>
          </ComboboxItem>
        </ComboboxGroup>
      </ComboboxList>
    </Combobox>
    <ShowcaseVariant label="Vista fija">
      <div class="bg-popover text-popover-foreground ring-foreground/10 w-56 rounded-md p-1 text-sm shadow-md ring-1">
        <p class="text-muted-foreground flex items-center gap-2 border-b px-2 py-1.5"><Search class="size-4" /> Buscar framework...</p>
        <p class="bg-accent text-accent-foreground mt-1 flex items-center justify-between rounded-sm px-2 py-1.5">Vue <Check class="size-4" /></p>
        <p v-for="item in frameworks.slice(1)" :key="item" class="px-2 py-1.5">{{ item }}</p>
      </div>
    </ShowcaseVariant>
  </ShowcaseSection>

  <ShowcaseSection title="Calendar" group="Formularios">
    <div class="flex flex-wrap gap-4">
      <ShowcaseVariant label="Un día">
        <Calendar v-model="day" locale="es-ES" :week-starts-on="1" class="bg-card w-fit rounded-md border" />
      </ShowcaseVariant>
      <ShowcaseVariant label="Con selector de mes y año">
        <Calendar locale="es-ES" :week-starts-on="1" layout="month-and-year" class="bg-card w-fit rounded-md border" />
      </ShowcaseVariant>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Date picker" group="Formularios" hint="No es un componente propio: popover y calendar.">
    <div class="flex flex-wrap items-start gap-6">
      <ShowcaseVariant label="Fecha">
        <Popover>
          <PopoverTrigger as-child>
            <Button variant="outline" class="w-52 justify-start" :class="{ 'text-muted-foreground': !picked }">
              <CalendarIcon /> {{ picked ? format(picked) : 'Elige una fecha' }}
            </Button>
          </PopoverTrigger>
          <PopoverContent class="w-auto p-0">
            <Calendar v-model="picked" locale="es-ES" :week-starts-on="1" />
          </PopoverContent>
        </Popover>
      </ShowcaseVariant>
      <ShowcaseVariant label="Rango">
        <Popover>
          <PopoverTrigger as-child>
            <Button variant="outline" class="w-72 justify-start">
              <CalendarIcon /> {{ format(period.start) }} – {{ format(period.end) }}
            </Button>
          </PopoverTrigger>
          <PopoverContent class="w-auto p-0">
            <RangeCalendar v-model="period" locale="es-ES" :week-starts-on="1" />
          </PopoverContent>
        </Popover>
      </ShowcaseVariant>
      <ShowcaseVariant label="Vista fija">
        <div class="bg-popover text-popover-foreground ring-foreground/10 w-fit rounded-md shadow-md ring-1">
          <RangeCalendar :default-value="{ start: now, end: now.add({ days: 4 }) }" locale="es-ES" :week-starts-on="1" />
        </div>
      </ShowcaseVariant>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Radio group" group="Formularios">
    <div class="flex flex-wrap gap-10">
      <ShowcaseVariant label="Vertical">
        <RadioGroup default-value="comfortable" aria-label="Densidad">
          <div v-for="[value, label] in [['compact', 'Compacta'], ['comfortable', 'Cómoda'], ['spacious', 'Amplia']]" :key="value" class="flex items-center gap-2">
            <RadioGroupItem :id="`density-${value}`" :value="value!" />
            <Label :for="`density-${value}`">{{ label }}</Label>
          </div>
        </RadioGroup>
      </ShowcaseVariant>
      <ShowcaseVariant label="Horizontal y deshabilitado">
        <RadioGroup default-value="web" aria-label="Plataforma" class="flex gap-4">
          <div v-for="platform in ['web', 'móvil', 'tv']" :key="platform" class="flex items-center gap-2">
            <RadioGroupItem :id="`platform-${platform}`" :value="platform" :disabled="platform === 'tv'" />
            <Label :for="`platform-${platform}`">{{ platform }}</Label>
          </div>
        </RadioGroup>
      </ShowcaseVariant>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Slider" group="Formularios">
    <div class="grid gap-6 sm:grid-cols-2">
      <ShowcaseVariant :label="`Valor: ${volume[0]}`">
        <Slider v-model="volume" :max="100" :step="1" aria-label="Volumen" />
      </ShowcaseVariant>
      <ShowcaseVariant :label="`Rango: ${range[0]} – ${range[1]}`">
        <Slider v-model="range" :max="100" :step="5" aria-label="Rango" />
      </ShowcaseVariant>
      <ShowcaseVariant label="Deshabilitado">
        <Slider :default-value="[40]" disabled aria-label="Deshabilitado" />
      </ShowcaseVariant>
    </div>
  </ShowcaseSection>

  <ShowcaseSection title="Switch" group="Formularios">
    <div class="flex flex-wrap gap-6">
      <div class="flex items-center gap-2"><Switch id="switch-off" /><Label for="switch-off">Apagado</Label></div>
      <div class="flex items-center gap-2"><Switch id="switch-on" :default-value="true" /><Label for="switch-on">Encendido</Label></div>
      <div class="flex items-center gap-2"><Switch id="switch-sm" size="sm" :default-value="true" /><Label for="switch-sm">Pequeño</Label></div>
      <div class="flex items-center gap-2"><Switch id="switch-disabled" disabled /><Label for="switch-disabled">Deshabilitado</Label></div>
    </div>
  </ShowcaseSection>
</template>

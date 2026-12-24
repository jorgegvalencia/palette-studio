<script setup lang="ts">
import { useEventListener, useMutationObserver } from '@vueuse/core'
import { computed, shallowRef, useTemplateRef, watch } from 'vue'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'

/** Índice de las secciones (`data-section`) del contenedor, marcando la que se está viendo. */
const props = defineProps<{ container: HTMLElement | null, compact?: boolean }>()

/** Distancia desde el borde superior a partir de la cual una sección se da por actual. */
const OFFSET = 96

const sections = shallowRef<HTMLElement[]>([])
const scrolled = shallowRef(0)
/** Sección elegida en el índice; manda hasta que el usuario vuelve a desplazarse. */
const pinned = shallowRef<HTMLElement | null>(null)

const nav = useTemplateRef<HTMLElement>('nav')

const active = computed(() =>
  pinned.value && sections.value.includes(pinned.value) ? pinned.value : sections.value[scrolled.value],
)

function update() {
  const container = props.container
  if (!container) return
  const { scrollTop, scrollHeight, clientHeight } = container
  // En el último tramo la línea de lectura baja hasta el borde inferior, para que las
  // últimas secciones, que nunca llegan arriba, también se marquen.
  const max = scrollHeight - clientHeight
  const ramp = Math.min(max, clientHeight - OFFSET)
  const progress = ramp > 0 ? Math.max(0, (scrollTop - (max - ramp)) / ramp) : 0
  const shift = progress * (clientHeight - OFFSET)
  const line = container.getBoundingClientRect().top + OFFSET + shift
  const passed = sections.value.filter((section) => section.getBoundingClientRect().top <= line)
  scrolled.value = Math.max(0, passed.length - 1)
}

function collect() {
  const found = [...(props.container?.querySelectorAll<HTMLElement>('[data-section]:not([data-unaffected])') ?? [])]
  // Solo se reasigna si cambia: el propio índice vive dentro del contenedor observado.
  if (found.length !== sections.value.length || found.some((el, i) => el !== sections.value[i])) {
    sections.value = found
    pinned.value = null
  }
  update()
}

// El índice puede ser más alto que la pantalla: se desplaza para no perder de vista la sección actual.
watch(active, () => {
  const list = nav.value
  const current = list?.querySelector<HTMLElement>('[aria-current]')
  if (!list || !current) return
  const offset = current.getBoundingClientRect().top - list.getBoundingClientRect().top
  if (offset < 0 || offset + current.offsetHeight > list.clientHeight) {
    list.scrollTop += offset - list.clientHeight / 2
  }
}, { flush: 'post' })

const container = computed(() => props.container)
useMutationObserver(container, collect, { childList: true, subtree: true, attributeFilter: ['data-unaffected'] })
// El contenido ya puede estar pintado cuando llega el contenedor: no habrá mutación que avise.
watch(container, collect, { immediate: true, flush: 'post' })
useEventListener(container, 'scroll', update, { passive: true })
useEventListener(container, ['wheel', 'touchstart', 'pointerdown', 'keydown'], (event: Event) => {
  if (!(event.target as HTMLElement).closest('[data-section-nav]')) pinned.value = null
}, { passive: true })
useEventListener(window, 'resize', update)

function goTo(section: HTMLElement) {
  pinned.value = section
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  section.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

function goToIndex(value: unknown) {
  const section = sections.value[Number(value)]
  if (section) goTo(section)
}
</script>

<template>
  <NativeSelect
    v-if="compact && sections.length > 1"
    size="sm"
    aria-label="Ir a la sección"
    :model-value="String(active ? sections.indexOf(active) : 0)"
    @update:model-value="goToIndex"
  >
    <NativeSelectOption v-for="(section, index) in sections" :key="section.dataset.section" :value="String(index)">
      {{ section.dataset.section }}
    </NativeSelectOption>
  </NativeSelect>
  <nav v-else-if="!compact && sections.length > 1" ref="nav" data-section-nav aria-label="Secciones" class="max-h-[calc(100dvh-12rem)] overflow-y-auto">
    <p class="text-muted-foreground pb-2 text-xs font-semibold uppercase">En esta página</p>
    <ul class="border-l">
      <li v-for="(section, index) in sections" :key="section.dataset.section">
        <p
          v-if="section.dataset.group && section.dataset.group !== sections[index - 1]?.dataset.group"
          class="text-foreground pt-3 pb-1 pl-3 text-xs font-semibold"
        >
          {{ section.dataset.group }}
        </p>
        <button
          type="button"
          class="hover:text-foreground focus-visible:ring-ring/50 -ml-px block w-full cursor-pointer border-l-2 py-1 pl-3 text-left text-sm outline-none focus-visible:ring-3"
          :class="section === active ? 'border-primary text-foreground font-medium' : 'text-muted-foreground border-transparent'"
          :aria-current="section === active ? 'location' : undefined"
          @click="goTo(section)"
        >
          {{ section.dataset.section }}
        </button>
      </li>
    </ul>
  </nav>
</template>

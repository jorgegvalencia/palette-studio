<script setup lang="ts">
import { useEventListener, useMutationObserver } from '@vueuse/core'
import { computed, shallowRef, watch } from 'vue'

/** Índice de las secciones (`data-section`) del contenedor, marcando la que se está viendo. */
const props = defineProps<{ container: HTMLElement | null }>()

/** Distancia desde el borde superior a partir de la cual una sección se da por actual. */
const OFFSET = 96

const sections = shallowRef<HTMLElement[]>([])
const scrolled = shallowRef(0)
/** Sección elegida en el índice; manda hasta que el usuario vuelve a desplazarse. */
const pinned = shallowRef<HTMLElement | null>(null)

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
  const found = [...(props.container?.querySelectorAll<HTMLElement>('[data-section]') ?? [])]
  // Solo se reasigna si cambia: el propio índice vive dentro del contenedor observado.
  if (found.length !== sections.value.length || found.some((el, i) => el !== sections.value[i])) {
    sections.value = found
    pinned.value = null
  }
  update()
}

const container = computed(() => props.container)
useMutationObserver(container, collect, { childList: true, subtree: true })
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
</script>

<template>
  <nav v-if="sections.length > 1" data-section-nav aria-label="Secciones">
    <p class="text-muted-foreground pb-2 text-xs font-semibold uppercase">En esta página</p>
    <ul class="border-l">
      <li v-for="section in sections" :key="section.dataset.section">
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

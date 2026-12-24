<script setup lang="ts">
/** Área de saturación y brillo más barra de tono, sin depender del panel de color del sistema. */
import { converter, formatHex } from 'culori'
import { computed, reactive, watch } from 'vue'

const props = defineProps<{ modelValue: `#${string}`, label: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: `#${string}`] }>()

const toHsv = converter('hsv')
// El estado va en HSV: en HEX se perdería el tono al pasar por un gris o por el negro.
const hsv = reactive({ h: 0, s: 0, v: 0 })
const toHex = () => formatHex({ mode: 'hsv', ...hsv }) as `#${string}`

watch(() => props.modelValue, (value) => {
  if (value.toLowerCase() === toHex()) return
  const { h, s, v } = toHsv(value)!
  Object.assign(hsv, { h: h ?? hsv.h, s, v })
}, { immediate: true })

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const percent = (value: number) => Math.round(value * 100)
const hueColor = computed(() => formatHex({ mode: 'hsv', h: hsv.h, s: 1, v: 1 }))

function set(next: Partial<typeof hsv>) {
  Object.assign(hsv, next)
  emit('update:modelValue', toHex())
}

function pick(event: PointerEvent) {
  const box = (event.currentTarget as HTMLElement).getBoundingClientRect()
  set({ s: clamp((event.clientX - box.left) / box.width), v: clamp(1 - (event.clientY - box.top) / box.height) })
}

function start(event: PointerEvent) {
  if (event.button !== 0) return
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  pick(event)
}

function drag(event: PointerEvent) {
  if ((event.currentTarget as HTMLElement).hasPointerCapture(event.pointerId)) pick(event)
}

const ARROWS: Record<string, [s: number, v: number]> = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowDown: [0, -1], ArrowUp: [0, 1],
}

/** Flechas: 1 %; con Mayúsculas, 10 %. */
function move(event: KeyboardEvent) {
  const arrow = ARROWS[event.key]
  if (!arrow) return
  event.preventDefault()
  const step = event.shiftKey ? 0.1 : 0.01
  set({ s: clamp(hsv.s + arrow[0] * step), v: clamp(hsv.v + arrow[1] * step) })
}
</script>

<template>
  <div class="space-y-2">
    <div
      data-picker-area
      role="slider"
      tabindex="0"
      :aria-label="`Saturación y brillo de ${label}`"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuenow="percent(hsv.s)"
      :aria-valuetext="`Saturación ${percent(hsv.s)} %, brillo ${percent(hsv.v)} %`"
      class="focus-visible:ring-ring/50 relative h-32 w-full cursor-crosshair touch-none rounded-md border outline-none focus-visible:ring-3"
      :style="{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), ${hueColor}` }"
      @pointerdown.prevent="start"
      @pointermove="drag"
      @keydown="move"
    >
      <span
        aria-hidden="true"
        class="pointer-events-none absolute size-3 -translate-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_#000]"
        :style="{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%` }"
      />
    </div>
    <input
      type="range"
      min="0"
      max="360"
      :value="hsv.h"
      :aria-label="`Tono de ${label}`"
      class="color-range block"
      :style="{ background: 'linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)' }"
      @input="set({ h: Number(($event.target as HTMLInputElement).value) })"
    >
  </div>
</template>

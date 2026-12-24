<script setup lang="ts">
import { Copy } from '@lucide/vue'
import { computed } from 'vue'
import { Button } from '@/components/ui/button'
import { copyText } from '@/composables/useCopy'
import { useTokensStore } from '@/stores/tokens'
import { formatColor } from '@/tokens/color'
import { isBuiltinScale } from '@/tokens/primitives'
import { STEPS, type Step } from '@/tokens/scale'
import ColorEditor from './ColorEditor.vue'
import RemoveColorDialog from './RemoveColorDialog.vue'
import TokenRow from './TokenRow.vue'

const props = defineProps<{ scale: string }>()
const store = useTokensStore()

const modified = computed(() => STEPS.some((step) => store.isPrimitiveModified(`${props.scale}-${step}`)))
const color = (step: Step) => store.primitives[`${props.scale}-${step}`]!

/** Solo se puede restaurar un tono retocado a mano (o la base); el resto depende de la base. */
const resettable = (step: Step) =>
  step === 500
    ? isBuiltinScale(props.scale) && store.isPrimitiveModified(`${props.scale}-500`)
    : step in store.scales[props.scale]!.overrides
</script>

<template>
  <div class="space-y-1">
    <p class="text-muted-foreground pb-2 text-xs">El tono 500 es la base: al cambiarlo se regeneran los demás.</p>
    <p v-if="!isBuiltinScale(scale)" class="text-muted-foreground pb-2 text-xs">
      Al exportar genera clases de Tailwind: <code>bg-{{ scale }}-500</code>, <code>text-{{ scale }}-500</code>,
      <code>border-{{ scale }}-500</code>… (tonos 100 a 900).
    </p>
    <div v-for="step in STEPS" :key="step" :data-token="`--p-${scale}-${step}`" class="token-row">
      <TokenRow
        :variable="`--p-${scale}-${step}`"
        :modified="store.isPrimitiveModified(`${scale}-${step}`)"
        :resettable="resettable(step)"
        @reset="store.resetStep(scale, step)"
      >
        <template #swatch>
          <ColorEditor
            :color="color(step)"
            :format="store.format"
            :variable="`--p-${scale}-${step}`"
            @change="store.setStep(scale, step, $event)"
          />
        </template>
        <span class="text-muted-foreground font-mono text-[0.7rem] whitespace-nowrap">
          {{ formatColor(color(step), store.format) }}
        </span>
        <Button
          variant="ghost"
          size="icon-xs"
          :aria-label="`Copiar el valor de --p-${scale}-${step}`"
          @click="copyText(formatColor(color(step), store.format))"
        >
          <Copy />
        </Button>
      </TokenRow>
    </div>
    <div class="flex flex-wrap gap-2 pt-2">
      <Button v-if="modified" variant="outline" size="xs" @click="store.resetScale(scale)">
        Restaurar escala {{ scale }}
      </Button>
      <RemoveColorDialog v-if="!isBuiltinScale(scale)" :scale="scale" />
    </div>
  </div>
</template>

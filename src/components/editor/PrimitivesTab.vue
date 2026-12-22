<script setup lang="ts">
import { ChevronRight, Copy } from '@lucide/vue'
import { computed, reactive } from 'vue'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { copyText } from '@/composables/useCopy'
import { useTokensStore } from '@/stores/tokens'
import { formatColor } from '@/tokens/color'
import { isBuiltinScale, SCALE_NAMES, type ScaleName } from '@/tokens/primitives'
import { STEPS, type Step } from '@/tokens/scale'
import AddColorDialog from './AddColorDialog.vue'
import ColorEditor from './ColorEditor.vue'
import RemoveColorDialog from './RemoveColorDialog.vue'
import TokenRow from './TokenRow.vue'

const store = useTokensStore()

/** Las dos primeras escalas empiezan abiertas. */
const opened = reactive<Record<ScaleName, boolean>>(
  Object.fromEntries(SCALE_NAMES.slice(0, 2).map((scale) => [scale, true])),
)

const modifiedCount = computed(
  () =>
    Object.fromEntries(
      store.scaleNames.map((scale) => [
        scale,
        STEPS.filter((step) => store.isPrimitiveModified(`${scale}-${step}`)).length,
      ]),
    ) as Record<ScaleName, number>,
)

/** Solo se puede restaurar un tono retocado a mano (o la base); el resto depende de la base. */
const resettable = (scale: ScaleName, step: Step) =>
  step === 500
    ? isBuiltinScale(scale) && store.isPrimitiveModified(`${scale}-500`)
    : step in store.scales[scale]!.overrides
</script>

<template>
  <div class="space-y-1">
    <p class="text-muted-foreground pb-2 text-xs">
      El tono 500 es la base de cada escala: al cambiarlo se regeneran los demás.
    </p>
    <Collapsible
      v-for="scale in store.scaleNames"
      :key="scale"
      v-model:open="opened[scale]"
      class="border-b"
    >
      <CollapsibleTrigger class="group focus-visible:ring-ring/50 flex w-full cursor-pointer items-center gap-2 rounded-md py-2 text-left outline-none focus-visible:ring-3">
        <ChevronRight class="size-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-90 motion-reduce:transition-none" />
        <span class="w-14 shrink-0 text-sm font-medium wrap-anywhere">{{ scale }}</span>
        <span class="flex h-4 flex-1 overflow-hidden rounded-sm" aria-hidden="true">
          <span
            v-for="step in STEPS"
            :key="step"
            class="flex-1"
            :style="{ backgroundColor: formatColor(store.primitives[`${scale}-${step}`]!) }"
          />
        </span>
        <span v-if="modifiedCount[scale]" class="text-muted-foreground text-xs">● {{ modifiedCount[scale] }}</span>
      </CollapsibleTrigger>
      <CollapsibleContent class="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden motion-reduce:animate-none">
      <div class="space-y-1 pb-3">
        <TokenRow
          v-for="step in STEPS"
          :key="step"
          :variable="`--p-${scale}-${step}`"
          :modified="store.isPrimitiveModified(`${scale}-${step}`)"
          :resettable="resettable(scale, step)"
          @reset="store.resetStep(scale, step)"
        >
          <template #swatch>
            <ColorEditor
              :color="store.primitives[`${scale}-${step}`]!"
              :format="store.format"
              :variable="`--p-${scale}-${step}`"
              @change="store.setStep(scale, step, $event)"
            />
          </template>
          <span class="text-muted-foreground font-mono text-[0.7rem] whitespace-nowrap">
            {{ formatColor(store.primitives[`${scale}-${step}`]!, store.format) }}
          </span>
          <Button
            variant="ghost"
            size="icon-xs"
            :aria-label="`Copiar el valor de --p-${scale}-${step}`"
            @click="copyText(formatColor(store.primitives[`${scale}-${step}`]!, store.format))"
          >
            <Copy />
          </Button>
        </TokenRow>
        <div class="flex flex-wrap gap-2">
          <Button v-if="modifiedCount[scale]" variant="outline" size="xs" @click="store.resetScale(scale)">
            Restaurar escala {{ scale }}
          </Button>
          <RemoveColorDialog v-if="!isBuiltinScale(scale)" :scale="scale" />
        </div>
      </div>
      </CollapsibleContent>
    </Collapsible>
    <div class="pt-3">
      <AddColorDialog @added="opened[$event] = true" />
    </div>
  </div>
</template>

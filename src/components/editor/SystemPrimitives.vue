<script setup lang="ts">
import { computed } from 'vue'
import { useTokensStore } from '@/stores/tokens'
import { FONT_STACKS, formatShadow, LIMITS, SHADOW_FIELDS, type NumericGroup, type SystemGroup } from '@/tokens/system'
import NumberInput from './NumberInput.vue'
import TokenRow from './TokenRow.vue'

const props = defineProps<{ group: SystemGroup }>()
const store = useTokensStore()

const keys = computed(() =>
  Object.keys(props.group === 'font-family' ? FONT_STACKS : store.system.primitives[props.group]),
)
const numeric = computed(() => props.group as NumericGroup)
</script>

<template>
  <div class="space-y-1">
    <template v-if="group === 'font-family'">
      <div v-for="(stack, key) in FONT_STACKS" :key="key" :data-token="`--p-font-family-${key}`" tabindex="0" class="token-row">
        <TokenRow :variable="`--p-font-family-${key}`" :modified="false">
          <span class="text-base" :style="{ fontFamily: stack }">Aa Bb 123</span>
        </TokenRow>
      </div>
    </template>

    <template v-else-if="group === 'shadow'">
      <div v-for="level in keys" :key="level" :data-token="`--p-shadow-${level}`" class="token-row space-y-1">
        <TokenRow
          :variable="`--p-shadow-${level}`"
          :modified="store.isShadowModified(level)"
          @reset="store.resetShadow(level)"
        >
          <span
            aria-hidden="true"
            class="size-6 rounded-md bg-white"
            :style="{ boxShadow: formatShadow(store.shadowValue(level)) }"
          />
        </TokenRow>
        <div class="grid grid-cols-3 gap-2">
          <label v-for="field in SHADOW_FIELDS" :key="field.key" class="text-muted-foreground flex flex-col gap-0.5 text-[0.7rem]">
            <span>{{ field.label }}</span>
            <NumberInput
              :model-value="store.shadowValue(level)[field.key]"
              :min="field.min"
              :max="field.max"
              :label="`${field.label} de --p-shadow-${level}`"
              @update:model-value="store.setShadow(level, field.key, $event)"
            />
          </label>
        </div>
      </div>
    </template>

    <template v-else>
      <div v-for="key in keys" :key="key" :data-token="`--p-${group}-${key}`" class="token-row">
        <TokenRow
          :variable="`--p-${group}-${key}`"
          :modified="store.isNumberModified(numeric, key)"
          @reset="store.resetNumber(numeric, key)"
        >
          <NumberInput
            :model-value="store.systemValue(numeric, key)"
            v-bind="LIMITS[numeric]"
            :label="`Valor de --p-${group}-${key}`"
            @update:model-value="store.setNumber(numeric, key, $event)"
          />
          <span class="text-muted-foreground w-4 text-xs">{{ LIMITS[numeric].unit }}</span>
        </TokenRow>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useTokensStore } from '@/stores/tokens'
import { FONT_STACKS, formatShadow, LIMITS, SHADOW_FIELDS, type NumericGroup, type SystemGroup } from '@/tokens/system'
import { CATEGORY_GROUPS, GROUP_LABELS, type SystemCategory } from './categories'
import NumberInput from './NumberInput.vue'
import TokenRow from './TokenRow.vue'

defineProps<{ category: SystemCategory }>()
const store = useTokensStore()

const keys = (group: SystemGroup) =>
  Object.keys(group === 'font-family' ? FONT_STACKS : store.system.primitives[group])

const asNumeric = (group: SystemGroup) => group as NumericGroup
</script>

<template>
  <div class="space-y-4">
    <section v-for="group in CATEGORY_GROUPS[category]" :key="group" class="space-y-1">
      <h3 class="text-sm font-semibold">{{ GROUP_LABELS[group] }}</h3>

      <template v-if="group === 'font-family'">
        <div v-for="(stack, key) in FONT_STACKS" :key="key">
          <TokenRow :variable="`--p-font-family-${key}`" :modified="false">
            <span class="text-base" :style="{ fontFamily: stack }">Aa Bb 123</span>
          </TokenRow>
        </div>
      </template>

      <template v-else-if="group === 'shadow'">
        <div v-for="level in keys(group)" :key="level" class="space-y-1 border-b pb-3">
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
        <TokenRow
          v-for="key in keys(group)"
          :key="key"
          :variable="`--p-${group}-${key}`"
          :modified="store.isNumberModified(asNumeric(group), key)"
          @reset="store.resetNumber(asNumeric(group), key)"
        >
          <NumberInput
            :model-value="store.systemValue(asNumeric(group), key)"
            v-bind="LIMITS[asNumeric(group)]"
            :label="`Valor de --p-${group}-${key}`"
            @update:model-value="store.setNumber(asNumeric(group), key, $event)"
          />
          <span class="text-muted-foreground w-4 text-xs">{{ LIMITS[asNumeric(group)].unit }}</span>
        </TokenRow>
      </template>
    </section>
  </div>
</template>

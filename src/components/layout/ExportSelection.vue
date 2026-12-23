<script setup lang="ts">
import { CheckIcon, ChevronRight, Minus } from '@lucide/vue'
import { reactive } from 'vue'
import { Checkbox } from '@/components/ui/checkbox'
import type { ExportCategory, ExportItem } from '@/workspace/exportCatalog'

defineProps<{ catalog: ExportCategory[] }>()
/** Se guarda lo desmarcado, para que lo que se cree después salga marcado. */
const excluded = defineModel<Set<string>>('excluded', { required: true })

const open = reactive(new Set<string>())
const toggleOpen = (id: string) => (open.has(id) ? open.delete(id) : open.add(id))

const itemsOf = (category: ExportCategory) => category.groups.flatMap((group) => group.items)
const checkedCount = (items: ExportItem[]) => items.filter((item) => !excluded.value.has(item.id)).length

function state(items: ExportItem[]) {
  const count = checkedCount(items)
  return count === 0 ? false : count === items.length ? true : 'indeterminate'
}

function set(items: ExportItem[], checked: boolean) {
  const next = new Set(excluded.value)
  for (const item of items) {
    if (checked) next.delete(item.id)
    else next.add(item.id)
  }
  excluded.value = next
}
</script>

<template>
  <div class="space-y-3 text-sm">
    <section v-for="category in catalog" :key="category.id" :aria-label="category.label">
      <label class="flex items-center gap-2 py-1 font-semibold">
        <Checkbox
          :model-value="state(itemsOf(category))"
          @update:model-value="set(itemsOf(category), $event === true)"
        >
          <template #default="{ state: checked }">
            <Minus v-if="checked === 'indeterminate'" />
            <CheckIcon v-else />
          </template>
        </Checkbox>
        {{ category.label }}
        <span class="text-muted-foreground ml-auto text-xs font-normal">
          {{ checkedCount(itemsOf(category)) }}/{{ itemsOf(category).length }}
        </span>
      </label>

      <div v-for="group in category.groups" :key="group.id" class="pl-4">
        <div class="flex items-center gap-2 py-0.5">
          <Checkbox
            :model-value="state(group.items)"
            :aria-label="`${category.label}: ${group.title}`"
            @update:model-value="set(group.items, $event === true)"
          >
            <template #default="{ state: checked }">
              <Minus v-if="checked === 'indeterminate'" />
              <CheckIcon v-else />
            </template>
          </Checkbox>
          <button
            type="button"
            class="focus-visible:ring-ring flex min-w-0 flex-1 cursor-pointer items-center gap-1 rounded-sm text-left outline-none focus-visible:ring-2"
            :aria-expanded="open.has(group.id)"
            @click="toggleOpen(group.id)"
          >
            <span class="truncate">{{ group.title }}</span>
            <ChevronRight
              class="text-muted-foreground size-3.5 shrink-0 transition-transform motion-reduce:transition-none"
              :class="open.has(group.id) && 'rotate-90'"
            />
          </button>
        </div>
        <ul v-if="open.has(group.id)" class="space-y-1 py-1 pl-6">
          <li v-for="item in group.items" :key="item.id">
            <label class="flex items-center gap-2">
              <Checkbox
                :model-value="!excluded.has(item.id)"
                @update:model-value="set([item], $event === true)"
              />
              <span class="font-mono text-xs wrap-anywhere">{{ item.label }}</span>
            </label>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

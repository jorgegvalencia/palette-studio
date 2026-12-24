<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import BridgeRows from '@/components/editor/BridgeRows.vue'
import SemanticRows from '@/components/editor/SemanticRows.vue'
import SystemBridge from '@/components/editor/SystemBridge.vue'
import SystemSemantic from '@/components/editor/SystemSemantic.vue'
import SectionNav from '@/components/layout/SectionNav.vue'
import { useTheme } from '@/composables/useTheme'
import { useTokensStore } from '@/stores/tokens'
import { CATEGORIES, groupsFor } from '@/workspace/groups'

const store = useTokensStore()
const { theme } = useTheme()
const content = useTemplateRef<HTMLElement>('content')

const sections = computed(() =>
  CATEGORIES.flatMap(({ id, label }) =>
    groupsFor('usage', id, store.scaleNames).map((group) => ({ category: label, group })),
  ),
)
</script>

<template>
  <main ref="content" class="editor-chrome @container relative min-h-0 min-w-0 flex-1 overflow-y-auto p-6 [scrollbar-gutter:stable]">
    <div class="mx-auto flex max-w-5xl justify-center gap-8 @5xl:max-w-[76rem]">
      <div class="w-full max-w-5xl min-w-0 space-y-10">
        <p class="text-muted-foreground text-sm">
          Todas las variables semánticas y puente. Editando el tema
          <strong>{{ theme === 'light' ? 'claro' : 'oscuro' }}</strong>; el puente es igual en ambos.
        </p>
        <section
          v-for="{ category, group } in sections"
          :key="group.id"
          :data-section="group.title"
          :data-group="category"
          class="scroll-mt-6 space-y-3"
        >
          <h2 class="border-b pb-2 font-semibold">
            <span class="text-muted-foreground font-normal">{{ category }} · </span>{{ group.title }}
          </h2>
          <div class="grid items-start gap-x-10 gap-y-6 @3xl:grid-cols-2">
            <div class="min-w-0 space-y-2">
              <h3 class="text-muted-foreground text-xs font-semibold uppercase">Semánticas</h3>
              <SemanticRows v-if="group.kind === 'color'" :names="group.names" bare />
              <SystemSemantic v-else-if="group.kind === 'system'" :names="group.names" bare />
            </div>
            <div class="min-w-0 space-y-2">
              <h3 class="text-muted-foreground text-xs font-semibold uppercase">Puente (shadcn)</h3>
              <BridgeRows v-if="group.kind === 'color'" :variables="group.variables" bare />
              <SystemBridge v-else-if="group.kind === 'system'" :variables="group.variables" bare />
            </div>
          </div>
        </section>
      </div>
      <div class="sticky top-0 hidden w-[11rem] shrink-0 self-start @5xl:block">
        <SectionNav :container="content" />
      </div>
    </div>
  </main>
</template>

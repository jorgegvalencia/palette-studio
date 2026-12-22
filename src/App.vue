<script setup lang="ts">
import 'vue-sonner/style.css'
import { useTemplateRef } from 'vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import EditorPanel from '@/components/layout/EditorPanel.vue'
import SectionNav from '@/components/layout/SectionNav.vue'
import ColorTokens from '@/components/showcase/ColorTokens.vue'
import ComponentShowcase from '@/components/showcase/ComponentShowcase.vue'
import DashboardExample from '@/components/showcase/examples/DashboardExample.vue'
import SettingsExample from '@/components/showcase/examples/SettingsExample.vue'
import StatesShowcase from '@/components/showcase/StatesShowcase.vue'
import SystemPreview from '@/components/showcase/SystemPreview.vue'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Toaster } from '@/components/ui/sonner'
import { useTokenStyle } from '@/composables/useTokenStyle'

useTokenStyle()
const content = useTemplateRef<HTMLElement>('content')
</script>

<template>
  <div class="flex h-dvh flex-col overflow-hidden">
    <AppHeader />
    <div class="flex min-h-0 flex-1 flex-col md:flex-row">
      <EditorPanel />
      <main
        ref="content"
        class="@container min-h-0 min-w-0 flex-1 overflow-y-auto p-6 [scrollbar-gutter:stable] md:pr-(--page-gutter)"
      >
        <div class="mx-auto flex max-w-3xl justify-center gap-8 @3xl:max-w-[61rem]">
            <Tabs default-value="components" class="w-full max-w-3xl min-w-0 gap-6">
              <TabsList>
                <TabsTrigger value="components">Componentes</TabsTrigger>
                <TabsTrigger value="states">Estados</TabsTrigger>
                <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
                <TabsTrigger value="settings">Ajustes</TabsTrigger>
                <TabsTrigger value="system">Sistema</TabsTrigger>
              </TabsList>
              <TabsContent value="components"><ComponentShowcase /></TabsContent>
              <TabsContent value="states"><StatesShowcase /></TabsContent>
              <TabsContent value="dashboard"><DashboardExample /></TabsContent>
              <TabsContent value="settings"><SettingsExample /></TabsContent>
              <TabsContent value="system">
                <div class="space-y-10">
                  <ColorTokens />
                  <SystemPreview />
                </div>
              </TabsContent>
            </Tabs>
          <!-- La columna se reserva siempre para que el contenido no salte entre pestañas. -->
          <div class="sticky top-0 hidden w-[11rem] shrink-0 self-start @3xl:block">
            <SectionNav :container="content" />
          </div>
        </div>
      </main>
    </div>
  </div>
  <Toaster />
</template>

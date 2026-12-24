<script setup lang="ts">
import 'vue-sonner/style.css'
import AppHeader from '@/components/layout/AppHeader.vue'
import PreviewPane from '@/components/preview/PreviewPane.vue'
import { Toaster } from '@/components/ui/sonner'
import AllView from '@/components/workspace/AllView.vue'
import CategoryNav from '@/components/workspace/CategoryNav.vue'
import EditorColumn from '@/components/workspace/EditorColumn.vue'
import FullView from '@/components/workspace/FullView.vue'
import GroupList from '@/components/workspace/GroupList.vue'
import MapView from '@/components/workspace/MapView.vue'
import { useTokenStyle } from '@/composables/useTokenStyle'
import { useWorkspace } from '@/composables/useWorkspace'

useTokenStyle()
const { section } = useWorkspace()
</script>

<template>
  <div class="flex h-dvh flex-col overflow-hidden">
    <AppHeader />
    <FullView v-if="section === 'full'" />
    <AllView v-else-if="section === 'all'" />
    <MapView v-else-if="section === 'map'" />
    <template v-else>
      <CategoryNav />
      <!-- En pantallas estrechas se apilan, con los ejemplos antes que el editor. -->
      <main class="flex min-h-0 flex-1 flex-col lg:flex-row">
        <GroupList />
        <PreviewPane class="order-none lg:order-last" />
        <EditorColumn class="border-t lg:border-t-0" />
      </main>
    </template>
  </div>
  <Toaster />
</template>

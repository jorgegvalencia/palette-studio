<script setup lang="ts">
import 'vue-sonner/style.css'
import { defineAsyncComponent } from 'vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import { Toaster } from '@/components/ui/sonner'
import CatalogView from '@/components/workspace/CatalogView.vue'
import TokenPanel from '@/components/workspace/TokenPanel.vue'
import { useTokenStyle } from '@/composables/useTokenStyle'
import { useWorkspace } from '@/composables/useWorkspace'

// El mapa solo se descarga al abrirlo.
const MapView = defineAsyncComponent(() => import('@/components/workspace/MapView.vue'))

useTokenStyle()
const { section } = useWorkspace()
</script>

<template>
  <div class="flex h-dvh flex-col overflow-hidden">
    <AppHeader />
    <MapView v-if="section === 'map'" />
    <!-- En pantallas estrechas se apilan, con el catálogo antes que el editor. -->
    <div v-else class="flex min-h-0 flex-1 flex-col lg:flex-row">
      <CatalogView class="lg:order-last" />
      <TokenPanel class="border-t lg:border-t-0" />
    </div>
  </div>
  <Toaster />
</template>

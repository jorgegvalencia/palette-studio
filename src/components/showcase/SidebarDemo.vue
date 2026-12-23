<script setup lang="ts">
import { ChartColumn, House, Settings, Users } from '@lucide/vue'
import { ref } from 'vue'
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu,
  SidebarMenuButton, SidebarMenuItem, SidebarProvider,
} from '@/components/ui/sidebar'

const items = [
  { title: 'Inicio', icon: House },
  { title: 'Clientes', icon: Users },
  { title: 'Informes', icon: ChartColumn },
  { title: 'Ajustes', icon: Settings },
]
const active = ref('Inicio')
</script>

<template>
  <div class="@container">
  <SidebarProvider class="h-72 min-h-0 overflow-hidden rounded-lg border">
    <Sidebar collapsible="none" class="w-full @3xs:w-[min(var(--sidebar-width),55%)] @3xs:border-r">
      <SidebarHeader class="font-semibold">
        <div class="flex items-center gap-2 px-2 py-1">
          <span class="bg-sidebar-primary text-sidebar-primary-foreground flex size-6 items-center justify-center rounded-md text-xs">A</span>
          Acme
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Aplicación</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem v-for="item in items" :key="item.title">
                <SidebarMenuButton :is-active="active === item.title" @click="active = item.title">
                  <component :is="item.icon" />
                  <span>{{ item.title }}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
    <div class="bg-background hidden min-w-0 flex-1 p-3 wrap-break-word @3xs:block">
      <p class="font-medium">{{ active }}</p>
      <p class="text-muted-foreground text-sm">Contenido de la sección.</p>
    </div>
  </SidebarProvider>
  </div>
</template>

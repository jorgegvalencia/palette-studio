<script setup lang="ts">
import ActionsCatalog from './catalog/ActionsCatalog.vue'
import ChatCatalog from './catalog/ChatCatalog.vue'
import DataCatalog from './catalog/DataCatalog.vue'
import FeedbackCatalog from './catalog/FeedbackCatalog.vue'
import FormsCatalog from './catalog/FormsCatalog.vue'
import NavigationCatalog from './catalog/NavigationCatalog.vue'
import OverlaysCatalog from './catalog/OverlaysCatalog.vue'
</script>

<template>
  <div class="space-y-10">
    <ActionsCatalog />
    <FormsCatalog />
    <NavigationCatalog />
    <DataCatalog />
    <OverlaysCatalog />
    <FeedbackCatalog />
    <ChatCatalog />
  </div>
</template>

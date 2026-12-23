<script setup lang="ts">
import { Check, FileText, TriangleAlert, X } from '@lucide/vue'
import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from '@/components/ui/attachment'
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from '@/components/ui/bubble'
import { Marker, MarkerContent, MarkerIcon } from '@/components/ui/marker'
</script>

<template>
  <div class="space-y-3">
    <Marker variant="separator"><MarkerContent>Hoy</MarkerContent></Marker>
    <BubbleGroup class="gap-4">
      <Bubble variant="muted">
        <BubbleContent>¿Has visto la paleta?</BubbleContent>
        <BubbleReactions>👍 2</BubbleReactions>
      </Bubble>
      <Bubble align="end"><BubbleContent>Sí, funciona mejor.</BubbleContent></Bubble>
      <Bubble variant="secondary"><BubbleContent>Burbuja secundaria</BubbleContent></Bubble>
      <Bubble variant="tinted"><BubbleContent>Burbuja teñida</BubbleContent></Bubble>
    </BubbleGroup>
    <Attachment class="w-full">
      <AttachmentMedia><FileText /></AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>guía.pdf</AttachmentTitle>
        <AttachmentDescription>2,4 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions><AttachmentAction aria-label="Quitar"><X /></AttachmentAction></AttachmentActions>
    </Attachment>
    <Attachment state="error" class="w-full">
      <AttachmentMedia><TriangleAlert /></AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>informe.pdf</AttachmentTitle>
        <AttachmentDescription>No se ha podido subir</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
    <Marker variant="border"><MarkerIcon><Check /></MarkerIcon><MarkerContent>2 archivos revisados</MarkerContent></Marker>
  </div>
</template>

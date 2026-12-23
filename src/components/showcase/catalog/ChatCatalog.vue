<script setup lang="ts">
import { Check, FileSpreadsheet, FileText, GitBranch, Image, LoaderCircle, TriangleAlert, X } from '@lucide/vue'
import {
  Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentGroup, AttachmentMedia, AttachmentTitle,
} from '@/components/ui/attachment'
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from '@/components/ui/bubble'
import { Marker, MarkerContent, MarkerIcon } from '@/components/ui/marker'
import ShowcaseSection from '../ShowcaseSection.vue'
import ShowcaseVariant from '../ShowcaseVariant.vue'

const bubbleVariants = ['secondary', 'muted', 'tinted', 'outline', 'destructive', 'ghost'] as const
const states = [
  { state: 'idle', title: 'brief.pdf', description: 'Listo para subir', icon: FileText },
  { state: 'uploading', title: 'paleta.png', description: 'Subiendo… 45 %', icon: LoaderCircle },
  { state: 'processing', title: 'datos.csv', description: 'Procesando…', icon: FileSpreadsheet },
  { state: 'error', title: 'informe.pdf', description: 'No se ha podido subir', icon: TriangleAlert },
  { state: 'done', title: 'guía.pdf', description: '2,4 MB', icon: FileText },
] as const
const sizes = ['default', 'sm', 'xs'] as const
</script>

<template>
  <ShowcaseSection title="Attachment" group="Chat y archivos">
    <ShowcaseVariant label="Estados">
      <div class="flex flex-wrap gap-3">
        <Attachment v-for="item in states" :key="item.state" :state="item.state" class="w-60">
          <AttachmentMedia><component :is="item.icon" :class="{ 'animate-spin': item.state === 'uploading' }" /></AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{{ item.title }}</AttachmentTitle>
            <AttachmentDescription>{{ item.description }}</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction :aria-label="`Quitar ${item.title}`"><X /></AttachmentAction>
          </AttachmentActions>
        </Attachment>
      </div>
    </ShowcaseVariant>
    <ShowcaseVariant label="Tamaños">
      <div class="flex flex-wrap items-center gap-3">
        <Attachment v-for="size in sizes" :key="size" :size="size">
          <AttachmentMedia><FileText /></AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>notas.txt</AttachmentTitle>
            <AttachmentDescription>{{ size }}</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      </div>
    </ShowcaseVariant>
    <ShowcaseVariant label="Vertical, en grupo">
      <AttachmentGroup>
        <Attachment v-for="name in ['portada.jpg', 'logo.svg', 'mockup.png']" :key="name" orientation="vertical">
          <AttachmentMedia><Image /></AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{{ name }}</AttachmentTitle>
            <AttachmentDescription>Imagen</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      </AttachmentGroup>
    </ShowcaseVariant>
  </ShowcaseSection>

  <ShowcaseSection title="Bubble" group="Chat y archivos">
    <ShowcaseVariant label="Conversación, con reacciones">
      <BubbleGroup class="gap-4">
        <Bubble variant="muted">
          <BubbleContent>¿Has visto la nueva paleta?</BubbleContent>
          <BubbleReactions>👍 2</BubbleReactions>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>Sí, el primario funciona mucho mejor.</BubbleContent>
        </Bubble>
      </BubbleGroup>
    </ShowcaseVariant>
    <ShowcaseVariant label="Variantes">
      <BubbleGroup>
        <Bubble v-for="variant in bubbleVariants" :key="variant" :variant="variant">
          <BubbleContent>Burbuja {{ variant }}</BubbleContent>
        </Bubble>
      </BubbleGroup>
    </ShowcaseVariant>
  </ShowcaseSection>

  <ShowcaseSection title="Marker" group="Chat y archivos">
    <Marker><MarkerIcon><GitBranch /></MarkerIcon><MarkerContent>Has creado una rama nueva</MarkerContent></Marker>
    <Marker variant="border"><MarkerIcon><Check /></MarkerIcon><MarkerContent>3 archivos revisados</MarkerContent></Marker>
    <Marker variant="separator"><MarkerContent>Hoy</MarkerContent></Marker>
    <Marker role="status"><MarkerIcon><LoaderCircle class="animate-spin" /></MarkerIcon><MarkerContent class="shimmer">Pensando…</MarkerContent></Marker>
  </ShowcaseSection>
</template>

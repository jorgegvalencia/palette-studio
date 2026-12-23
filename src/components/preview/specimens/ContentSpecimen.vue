<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
</script>

<template>
  <div class="space-y-3">
    <Accordion type="single" collapsible default-value="one">
      <AccordionItem value="one">
        <AccordionTrigger>¿Qué es un token primitivo?</AccordionTrigger>
        <AccordionContent>Un valor crudo de la paleta.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="two">
        <AccordionTrigger>¿Y uno semántico?</AccordionTrigger>
        <AccordionContent>Un nombre con intención.</AccordionContent>
      </AccordionItem>
    </Accordion>
    <Separator />
    <div class="flex items-center gap-3">
      <Avatar><AvatarFallback class="bg-primary text-primary-foreground">CD</AvatarFallback></Avatar>
      <AvatarGroup>
        <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
        <Avatar><AvatarFallback>IJ</AvatarFallback></Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
    </div>
  </div>
</template>

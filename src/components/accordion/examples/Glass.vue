<script setup lang="ts">
import { ElfAccordion, ElfAccordionContent, ElfAccordionItem, ElfAccordionTrigger } from '@xouyi/elfui'
</script>

<template>
  <div class="relative isolate w-full max-w-xl overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfAccordion glass type="single" collapsible default-value="rules" class="w-full max-w-md text-foreground">
      <ElfAccordionItem value="rules">
        <ElfAccordionTrigger>Match rules</ElfAccordionTrigger>
        <ElfAccordionContent>Two alliances of three robots compete for 2 minutes and 30 seconds.</ElfAccordionContent>
      </ElfAccordionItem>
      <ElfAccordionItem value="pit">
        <ElfAccordionTrigger>Pit checklist</ElfAccordionTrigger>
        <ElfAccordionContent>Battery, bumpers, radio and a clean bill of health.</ElfAccordionContent>
      </ElfAccordionItem>
    </ElfAccordion>
  </div>
</template>

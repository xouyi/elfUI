<script setup lang="ts">
import { ElfAccordion, ElfAccordionContent, ElfAccordionItem, ElfAccordionTrigger } from '@xouyi/elfui'
</script>

<template>
  <ElfAccordion type="multiple" :default-value="['routes', 'gear']" class="w-full max-w-lg">
    <ElfAccordionItem value="routes">
      <ElfAccordionTrigger>Routes</ElfAccordionTrigger>
      <ElfAccordionContent>Day walks, ridge paths and overnight treks.</ElfAccordionContent>
    </ElfAccordionItem>
    <ElfAccordionItem value="gear">
      <ElfAccordionTrigger>Gear</ElfAccordionTrigger>
      <ElfAccordionContent>Boots, packs and navigation.</ElfAccordionContent>
    </ElfAccordionItem>
    <ElfAccordionItem value="community">
      <ElfAccordionTrigger>Community</ElfAccordionTrigger>
      <ElfAccordionContent>Workshops, partners and social media.</ElfAccordionContent>
    </ElfAccordionItem>
  </ElfAccordion>
</template>

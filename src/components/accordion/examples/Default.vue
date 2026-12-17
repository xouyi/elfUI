<script setup lang="ts">
import { ElfAccordion, ElfAccordionContent, ElfAccordionItem, ElfAccordionTrigger } from '@xouyi/elfui'
</script>

<template>
  <ElfAccordion type="single" collapsible default-value="rules" class="w-full max-w-lg">
    <ElfAccordionItem value="rules">
      <ElfAccordionTrigger>Who can join the club?</ElfAccordionTrigger>
      <ElfAccordionContent>Anyone over 16 can apply. Members are approved by a volunteer.</ElfAccordionContent>
    </ElfAccordionItem>
    <ElfAccordionItem value="meetings">
      <ElfAccordionTrigger>When do we meet?</ElfAccordionTrigger>
      <ElfAccordionContent>Tuesday evenings, plus Saturdays during the summer season.</ElfAccordionContent>
    </ElfAccordionItem>
    <ElfAccordionItem value="dues">
      <ElfAccordionTrigger>Is there a fee?</ElfAccordionTrigger>
      <ElfAccordionContent>No. Donations and fundraisers cover maps and gear.</ElfAccordionContent>
    </ElfAccordionItem>
  </ElfAccordion>
</template>

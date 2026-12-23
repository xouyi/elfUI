<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import { ElfItem, ElfItemActions, ElfItemContent, ElfItemDescription, ElfItemTitle } from '@xouyi/elfui'
</script>

<template>
  <ElfItem as-child variant="outline" class="max-w-md">
    <a href="#route">
      <ElfItemContent>
        <ElfItemTitle>Lighthouse loop</ElfItemTitle>
        <ElfItemDescription>32 km, mostly flat, one café stop.</ElfItemDescription>
      </ElfItemContent>
      <ElfItemActions>
        <ChevronRight class="size-4 rtl:rotate-180" aria-hidden="true" />
      </ElfItemActions>
    </a>
  </ElfItem>
</template>

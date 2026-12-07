<script setup lang="ts">
import { ElfButton } from '@xouyi/elfui'
import { Filter } from '@lucide/vue'
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <ElfButton variant="subtle">
      <Filter aria-hidden="true" /> Filters
    </ElfButton>
    <ElfButton variant="subtle" size="sm">
      Clear
    </ElfButton>
    <ElfButton variant="underline">
      Show all matches
    </ElfButton>
  </div>
</template>

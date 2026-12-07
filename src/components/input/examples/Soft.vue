<script setup lang="ts">
import { ElfInput } from '@xouyi/elfui'
</script>

<template>
  <div class="flex w-72 max-w-full flex-col gap-3">
    <ElfInput variant="soft" size="sm" type="search" aria-label="Filter matches" placeholder="Filter by match or team" />
    <ElfInput variant="soft" size="sm" aria-label="Match note" placeholder="Short note, under 80 characters" />
  </div>
</template>

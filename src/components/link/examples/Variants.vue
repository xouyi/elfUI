<script setup lang="ts">
import { ElfLink } from '@xouyi/elfui'
</script>

<template>
  <div class="flex w-72 max-w-full flex-col items-start gap-4 text-sm">
    <p class="leading-6">
      Inline: the
      <ElfLink href="#match-schedule">match schedule</ElfLink>
      moves when a field fault delays a match.
    </p>
    <p class="leading-6 text-muted-foreground">
      Muted: last synced at 14:05 by the pit display.
      <ElfLink variant="muted" href="#sync-log">Sync log</ElfLink>
    </p>
    <ElfLink variant="standalone" href="#all-matches" arrow>View all matches</ElfLink>
  </div>
</template>

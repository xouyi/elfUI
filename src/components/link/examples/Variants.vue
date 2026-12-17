<script setup lang="ts">
import { ElfLink } from '@xouyi/elfui'
</script>

<template>
  <div class="flex w-72 max-w-full flex-col items-start gap-4 text-sm">
    <p class="leading-6">
      Inline: the
      <ElfLink href="#class-schedule">class schedule</ElfLink>
      moves when a room fault delays a class.
    </p>
    <p class="leading-6 text-muted-foreground">
      Muted: last synced at 14:05 by the front desk display.
      <ElfLink variant="muted" href="#sync-log">Sync log</ElfLink>
    </p>
    <ElfLink variant="standalone" href="#all-classes" arrow>View all classes</ElfLink>
  </div>
</template>

<script setup lang="ts">
import { ElfLogbook } from '@xouyi/elfui'

// With readonly there is no composer: a closed incident is a record, not a conversation.
const entries = [
  { id: 1, time: '2026-05-12T21:02:00', author: 'On-call', text: 'Disk usage on the media server passed 90%. Paging started.', tags: ['storage'] },
  { id: 2, time: '2026-05-12T21:40:00', author: 'On-call', text: 'Old transcodes deleted; usage back to 62%. Cleanup job scheduled weekly.', tags: ['storage', 'resolved'] },
]
</script>

<template>
  <div class="w-full max-w-xl">
    <ElfLogbook :entries="entries" readonly label="Closed incident" />
  </div>
</template>

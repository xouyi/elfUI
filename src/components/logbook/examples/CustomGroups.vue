<script setup lang="ts">
import { ElfLogbook } from '@xouyi/elfui'

// groupBy can be any function that returns a label: here the first tag decides the section.
const entries = [
  { id: 1, time: '2026-06-01T07:50:00', text: 'Error rate rose above 2% on the checkout service.', tags: ['checkout', 'alert'] },
  { id: 2, time: '2026-06-01T08:05:00', text: 'Rolled back the 14:2 release.', tags: ['checkout', 'rollback'] },
  { id: 3, time: '2026-06-01T09:30:00', text: 'Search index rebuild finished two hours late.', tags: ['search'] },
]
</script>

<template>
  <div class="w-full max-w-xl">
    <ElfLogbook :entries="entries" :group-by="entry => `Service: ${entry.tags?.[0] ?? 'other'}`" readonly label="Incident log" />
  </div>
</template>

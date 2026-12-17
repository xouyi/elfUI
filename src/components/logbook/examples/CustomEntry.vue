<script setup lang="ts">
import { ElfLogbook } from '@xouyi/elfui'

// The entry slot replaces the content of each article: here a recording note shows a timestamp in the episode.
const entries = [
  { id: 1, time: '2026-02-20T11:00:00', author: 'Editor', text: 'Remove the long pause before the first question.', tags: ['00:12:40'] },
  { id: 2, time: '2026-02-20T11:20:00', author: 'Editor', text: 'Level the guest audio; it is quieter than the host.', tags: ['00:31:05'] },
]
</script>

<template>
  <div class="w-full max-w-xl">
    <ElfLogbook :entries="entries" readonly label="Episode edit notes">
      <template #entry="{ entry }">
        <p class="break-words">
          <span class="font-medium">{{ entry.author }}</span>
          at <span class="tabular-nums">{{ entry.tags?.[0] }}</span>: {{ entry.text }}
        </p>
      </template>
    </ElfLogbook>
  </div>
</template>

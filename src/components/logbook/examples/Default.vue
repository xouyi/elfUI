<script setup lang="ts">
import type { LogbookEntry } from '@xouyi/elfui'
import { ElfLogbook } from '@xouyi/elfui'
import { ref } from 'vue'

// A workshop maintenance log. The composer adds an entry to the end of the list.
const entries = ref<LogbookEntry[]>([
  { id: 1, time: '2026-03-02T08:15:00', author: 'Morning shift', text: 'Replaced the blade on the band saw. Tension checked and the guide bearings are within spec.', tags: ['saw', 'blade'] },
  { id: 2, time: '2026-03-02T13:40:00', author: 'Workshop lead', text: 'Dust extractor filter is clogged. Cleaned it and ordered a spare.', tags: ['extractor'] },
])
const draft = ref('')

function add(text: string) {
  entries.value.push({ id: Date.now(), time: new Date().toISOString(), author: 'You', text })
  draft.value = ''
}
</script>

<template>
  <div class="w-full max-w-xl">
    <ElfLogbook v-model:draft="draft" :entries="entries" label="Workshop maintenance log" @submit="add" />
  </div>
</template>

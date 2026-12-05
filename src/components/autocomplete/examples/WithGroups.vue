<script setup lang="ts">
import { ElfAutocomplete } from '@xouyi/elfui'
import { ref } from 'vue'

const tools = [
  { label: 'Drill', group: 'Power tools' },
  { label: 'Impact driver', group: 'Power tools' },
  { label: 'Band saw', group: 'Power tools' },
  { label: 'Hex keys', group: 'Hand tools' },
  { label: 'Wire strippers', group: 'Hand tools' },
  { label: 'Crimper', group: 'Hand tools', disabled: true },
  { label: 'Safety glasses', group: 'Safety' },
]
const tool = ref('')
</script>

<template>
  <div class="w-full max-w-xs">
    <ElfAutocomplete v-model="tool" :suggestions="tools" placeholder="Tool" aria-label="Tool" />
  </div>
</template>

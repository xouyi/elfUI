<script setup lang="ts">
import type { StatusGlyphStatus } from '@xouyi/elfui'
import { ElfButton, ElfStatusGlyph } from '@xouyi/elfui'
import { ref } from 'vue'

const states: { status: StatusGlyphStatus, label: string }[] = [
  { status: 'pending', label: 'Waiting for the field connection' },
  { status: 'ok', label: 'Match data uploaded' },
  { status: 'error', label: 'Upload failed, will retry' },
]
const index = ref(0)
function next() {
  index.value = (index.value + 1) % states.length
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <ElfStatusGlyph live :status="states[index]!.status" :label="states[index]!.label" />
    <ElfButton variant="outline" size="sm" @click="next">
      Next state
    </ElfButton>
  </div>
</template>

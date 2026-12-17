<script setup lang="ts">
import { ElfHoldButton } from '@xouyi/elfui'
import { ref } from 'vue'

const last = ref('Nothing confirmed yet.')
</script>

<template>
  <div class="grid gap-3">
    <div class="flex flex-wrap gap-3">
      <ElfHoldButton :duration="500" variant="secondary" label="Archive (0.5 s)" @confirm="last = 'Archived after a short hold.'" />
      <ElfHoldButton :duration="2000" variant="destructive" label="Empty trash (2 s)" @confirm="last = 'Trash emptied after a long hold.'" />
    </div>
    <p class="text-sm text-muted-foreground" aria-live="polite">
      {{ last }}
    </p>
  </div>
</template>

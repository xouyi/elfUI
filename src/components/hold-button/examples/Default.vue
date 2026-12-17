<script setup lang="ts">
import { ElfHoldButton } from '@xouyi/elfui'
import { ref } from 'vue'

const deleted = ref(false)
</script>

<template>
  <div class="grid gap-3">
    <ElfHoldButton
      variant="destructive"
      label="Hold to delete"
      holding-label="Keep holding"
      @confirm="deleted = true"
    />
    <p class="text-sm text-muted-foreground" aria-live="polite">
      {{ deleted ? 'Draft deleted.' : 'Draft kept.' }}
    </p>
  </div>
</template>

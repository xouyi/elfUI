<script setup lang="ts">
import { ElfInput, ElfLabel } from '@xouyi/elfui'
</script>

<template>
  <div class="grid w-72 gap-2">
    <ElfLabel for="label-club-name">
      Club name
      <span aria-hidden="true" class="text-destructive-text">*</span>
    </ElfLabel>
    <ElfInput id="label-club-name" required placeholder="Harbour Walking Club" />
  </div>
</template>

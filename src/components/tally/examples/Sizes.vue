<script setup lang="ts">
import { ElfTally } from '@xouyi/elfui'
</script>

<template>
  <div class="flex flex-wrap items-end gap-6">
    <ElfTally label="Small, 44px" size="sm" :default-value="12" />
    <ElfTally label="Default, 56px" :default-value="12" />
    <ElfTally label="Large, 64px" size="lg" :default-value="12" />
  </div>
</template>
